import { spawnSync } from 'node:child_process';
import { accessSync, constants, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  API_DIR,
  API_PORT,
  PKG_ROOT,
  layoutReady,
  pkgVersion,
} from './constants.mjs';
import { loadRuntimeEnv, resolveHome } from './config.mjs';
import { prismaClientReady, resolvePrismaCli } from './prisma.mjs';
import { isPortFree } from './net.mjs';
import { findOnPath } from './sandbox.mjs';
import { t } from './i18n/index.mjs';
import { parseLatestVersion } from './version.mjs';

const MARKERS = { ok: '[ OK ]', warn: '[WARN]', fail: '[FAIL]' };

// The Pi SDK is ESM-only ("exports" has no "require" condition), so resolve it
// by scanning node_modules upward instead of require.resolve().
function findPiSdkDir() {
  const rel = join('node_modules', '@earendil-works', 'pi-coding-agent', 'package.json');
  const bases = [API_DIR, PKG_ROOT];
  let dir = PKG_ROOT;
  for (let i = 0; i < 6; i += 1) {
    dir = dirname(dir);
    bases.push(dir);
  }
  for (const base of bases) {
    const candidate = join(base, rel);
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function line(level, label, detail = '') {
  process.stdout.write(
    `${MARKERS[level]} ${label}${detail ? `${t('common.labelSeparator')}${detail}` : ''}\n`,
  );
}

export async function doctorCommand() {
  process.stdout.write(
    `${t('doctor.title', { version: pkgVersion(), root: PKG_ROOT })}\n\n`,
  );

  const major = Number(process.versions.node.split('.')[0]);
  line(
    major >= 20 ? 'ok' : 'fail',
    t('doctor.node'),
    `${process.version}${major >= 20 ? '' : t('doctor.nodeRequired')}`,
  );

  const ready = layoutReady();
  line(
    ready ? 'ok' : 'fail',
    t('doctor.layout'),
    ready ? 'apps/api/dist + apps/web/.next' : t('doctor.layoutMissing'),
  );
  if (!ready) return;

  const home = resolveHome();
  try {
    mkdirSync(home, { recursive: true, mode: 0o700 });
    accessSync(home, constants.W_OK);
    line('ok', t('doctor.home'), home);
  } catch (err) {
    line(
      'fail',
      t('doctor.home'),
      `${home}${t('doctor.notWritable', {
        message: err instanceof Error ? err.message : err,
      })}`,
    );
  }

  const dbFile = join(home, 'oteam.db');
  line(
    existsSync(dbFile) ? 'ok' : 'warn',
    t('doctor.database'),
    existsSync(dbFile)
      ? t('doctor.databaseDetail', {
          file: dbFile,
          size: Math.max(1, Math.round(statSync(dbFile).size / 1024)),
        })
      : t('doctor.dbNotCreated', { file: dbFile }),
  );

  const { env, envFile } = loadRuntimeEnv(home);
  line('ok', t('doctor.config'), envFile);

  const userCommand = join(home, 'bin', process.platform === 'win32' ? 'oteam.cmd' : 'oteam');
  line(
    existsSync(userCommand) ? 'ok' : 'warn',
    t('doctor.userCommand'),
    existsSync(userCommand) ? userCommand : t('doctor.userCommandMissing'),
  );
  const binDir = join(home, 'bin');
  const inPath = (process.env.PATH ?? '')
    .split(process.platform === 'win32' ? ';' : ':')
    .includes(binDir);
  line(
    inPath ? 'ok' : 'warn',
    t('doctor.path'),
    inPath ? t('doctor.pathPresent', { binDir }) : t('doctor.pathMissing', { binDir }),
  );

  const prismaCli = resolvePrismaCli();
  line(
    prismaCli ? 'ok' : 'fail',
    t('doctor.prismaCli'),
    prismaCli ?? t('common.notFound'),
  );
  line(
    prismaClientReady() ? 'ok' : 'warn',
    t('doctor.prismaClient'),
    prismaClientReady() ? t('doctor.generated') : t('doctor.notGenerated'),
  );

  const piSdk = findPiSdkDir();
  line(
    piSdk || env.PI_SDK_PATH ? 'ok' : 'warn',
    t('doctor.piSdk'),
    env.PI_SDK_PATH
      ? t('doctor.piSdkEnv', { path: env.PI_SDK_PATH })
      : piSdk ?? t('doctor.piSdkMissing'),
  );

  const backend = env.OTEAM_SANDBOX_BACKEND || 'bwrap';
  const mode = env.OTEAM_SANDBOX || 'auto';
  if (process.platform === 'linux') {
    const bwrap = findOnPath('bwrap');
    const docker = findOnPath('docker');
    line(
      bwrap ? 'ok' : mode === 'required' && backend === 'bwrap' ? 'fail' : 'warn',
      t('doctor.bwrap'),
      bwrap ?? t('common.notFound'),
    );
    line(
      docker ? 'ok' : 'warn',
      t('doctor.docker'),
      docker ?? t('common.notFound'),
    );
    line(
      'ok',
      t('doctor.sandboxConfig'),
      t('doctor.sandboxConfigDetail', { backend, mode }),
    );
  } else {
    line('warn', t('doctor.sandbox'), t('doctor.nonLinuxDetail'));
  }

  const py =
    env.OTEAM_PAGEINDEX_PYTHON ||
    join(
      API_DIR,
      'resources',
      'pageindex',
      'runtime',
      process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python',
    );
  line(
    existsSync(py) ? 'ok' : 'warn',
    t('doctor.pageindex'),
    existsSync(py) ? py : t('doctor.pageindexMissing'),
  );

  for (const [label, value] of [
    [t('doctor.apiPort'), API_PORT],
    [t('doctor.webPort'), 5080],
  ]) {
    const free = await isPortFree(value);
    line(
      free ? 'ok' : 'warn',
      label,
      t('doctor.portStatus', {
        port: value,
        state: free ? t('common.available') : t('common.inUse'),
      }),
    );
  }

  const npmBin = findOnPath('npm');
  if (npmBin) {
    const res = spawnSync(npmBin, ['view', '@oteam-ai/oteam', 'version', '--json'], {
      encoding: 'utf8',
      timeout: 5000,
      shell: process.platform === 'win32',
    });
    const latest = res.status === 0 ? parseLatestVersion(res.stdout) : null;
    if (latest) {
      const current = pkgVersion();
      line(
        latest === current ? 'ok' : 'warn',
        t('doctor.version'),
        latest === current
          ? current
          : t('doctor.versionLatest', { current, latest }),
      );
    } else {
      line('warn', t('doctor.version'), t('doctor.versionCheckFailed'));
    }
  }

  if (!prismaClientReady()) {
    process.stdout.write(`\n[oteam] ${t('doctor.firstRunHint')}\n`);
  }
}
