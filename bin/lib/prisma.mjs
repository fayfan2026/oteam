import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { API_DIR, PKG_ROOT } from './constants.mjs';
import { t } from './i18n/index.mjs';

const SCHEMA_ARGS = ['--schema', join('prisma', 'schema.prisma')];

function databaseUrl(env) {
  if (env.DATABASE_URL) return env.DATABASE_URL;
  const home = env.OTEAM_HOME;
  if (!home) return undefined;
  return `file:${join(home, 'oteam.db').replace(/\\/g, '/')}`;
}

export function resolvePrismaCli() {
  const requireFromRoot = createRequire(join(PKG_ROOT, 'package.json'));
  for (const base of [API_DIR, PKG_ROOT]) {
    try {
      return requireFromRoot.resolve('prisma/build/index.js', { paths: [base] });
    } catch {
      // try next resolution base
    }
  }
  return null;
}

function generatedDir() {
  return join(API_DIR, 'generated', 'prisma');
}

export function prismaClientReady() {
  const dir = generatedDir();
  if (!existsSync(join(dir, 'index.js'))) return false;
  try {
    return readdirSync(dir).some((name) => name.endsWith('.node'));
  } catch {
    return false;
  }
}

function runPrisma(cli, args, { env, stdio }) {
  const childEnv = { ...env, PRISMA_HIDE_UPDATE_MESSAGE: '1' };
  const url = databaseUrl(env);
  if (url) childEnv.DATABASE_URL = url;
  return spawnSync(process.execPath, [cli, ...args], {
    cwd: API_DIR,
    env: childEnv,
    stdio,
    encoding: 'utf8',
  });
}

function describeFailure(result, action) {
  const output = [result.stderr, result.stdout].filter(Boolean).join('\n').trim();
  const tail = output ? `\n${output.split('\n').slice(-12).join('\n')}` : '';
  const permissionHint = /EACCES|EPERM/.test(output)
    ? t('prisma.permissionHint')
    : '';
  return t('prisma.actionFailed', {
    action,
    status: result.status ?? result.signal ?? '?',
    hint: permissionHint,
    tail,
  });
}

export function ensurePrismaClient({ env, quiet = false }) {
  if (prismaClientReady()) return { generated: false };
  const cli = resolvePrismaCli();
  if (!cli) {
    throw new Error(t('prisma.cliMissing'));
  }
  if (!quiet) {
    console.log(`[oteam] ${t('prisma.firstRun')}`);
  }
  const result = runPrisma(cli, ['generate', ...SCHEMA_ARGS], {
    env,
    stdio: quiet ? 'pipe' : 'inherit',
  });
  if (result.status !== 0) {
    throw new Error(describeFailure(result, t('prisma.clientAction')));
  }
  if (!prismaClientReady()) {
    throw new Error(t('prisma.clientNotReady'));
  }
  return { generated: true };
}

export function pushSchema({ env }) {
  const cli = resolvePrismaCli();
  if (!cli) {
    throw new Error(t('prisma.cliMissingDb'));
  }
  console.log(`[oteam] ${t('prisma.dbInit')}`);
  const result = runPrisma(cli, ['db', 'push', '--skip-generate', ...SCHEMA_ARGS], {
    env,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    throw new Error(describeFailure(result, t('prisma.dbAction')));
  }
  return { pushed: true };
}
