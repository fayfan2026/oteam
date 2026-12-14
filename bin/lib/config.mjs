import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { t } from './i18n/index.mjs';

function envTemplate() {
  return [
    t('envTemplate.header'),
    t('envTemplate.dataHome'),
    '#',
    t('envTemplate.sandbox'),
    'OTEAM_SANDBOX=auto',
    '# OTEAM_SANDBOX_BACKEND=bwrap',
    t('envTemplate.maxPermission'),
    t('envTemplate.agentNetwork'),
    t('envTemplate.cliAgents'),
    t('envTemplate.webOrigin'),
    t('envTemplate.sessionTtl'),
    t('envTemplate.piSdk'),
    t('envTemplate.pageindex'),
    t('envTemplate.lang'),
    t('envTemplate.langHint'),
    '',
  ].join('\n');
}

export function resolveHome() {
  return process.env.OTEAM_HOME || join(homedir(), '.oteam');
}

export function ensureHome(home) {
  mkdirSync(home, { recursive: true, mode: 0o700 });
  const envFile = join(home, 'oteam.env');
  if (!existsSync(envFile)) {
    writeFileSync(envFile, envTemplate(), { mode: 0o600 });
    try {
      chmodSync(envFile, 0o600);
    } catch {
      // best effort on filesystems without chmod support
    }
  }
  return envFile;
}

function parseEnvFile(text) {
  const out = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

export function readEnvValueQuietly(home, key) {
  try {
    const envFile = join(home, 'oteam.env');
    if (!existsSync(envFile)) return undefined;
    return parseEnvFile(readFileSync(envFile, 'utf8'))[key];
  } catch {
    return undefined;
  }
}

export function loadRuntimeEnv(home) {
  const envFile = ensureHome(home);
  const fromFile = parseEnvFile(readFileSync(envFile, 'utf8'));
  const env = { ...process.env };
  for (const [key, value] of Object.entries(fromFile)) {
    if (env[key] === undefined) env[key] = value;
  }
  env.OTEAM_HOME = home;
  if (!env.OTEAM_SANDBOX) env.OTEAM_SANDBOX = 'auto';
  return { env, envFile };
}
