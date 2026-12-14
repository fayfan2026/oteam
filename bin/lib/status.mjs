import { existsSync, statSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { join } from 'node:path';
import { API_PORT, DEFAULT_WEB_PORT, pkgVersion } from './constants.mjs';
import { loadRuntimeEnv, resolveHome } from './config.mjs';
import { isPortFree } from './net.mjs';
import { isPidAlive, pidMatches, readState } from './state.mjs';
import { t } from './i18n/index.mjs';

const VIRTUAL_IFACE = /^(docker|br-|veth|virbr|vmnet|lo$|zt|tailscale)/i;
const PRIVATE_V4 = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;

function lanUrls(port) {
  const urls = [];
  for (const [name, list] of Object.entries(networkInterfaces())) {
    if (VIRTUAL_IFACE.test(name)) continue;
    for (const net of list ?? []) {
      if (net.family === 'IPv4' && !net.internal && PRIVATE_V4.test(net.address)) {
        urls.push(`http://${net.address}:${port}`);
      }
    }
  }
  return urls;
}

function dbSize(file) {
  try {
    return `${Math.max(1, Math.round(statSync(file).size / 1024 / 1024))} MB`;
  } catch {
    return null;
  }
}

export async function statusCommand() {
  const home = resolveHome();
  const state = readState(home);
  const { env, envFile } = loadRuntimeEnv(home);
  const dbFile = join(home, 'oteam.db');
  const running = Boolean(
    state && isPidAlive(state.pid) && pidMatches(state.pid, ['oteam']),
  );

  process.stdout.write(`${t('status.title', { version: pkgVersion(), home })}\n`);

  if (running) {
    const webPort = state.webPort ?? DEFAULT_WEB_PORT;
    const apiPort = state.apiPort ?? API_PORT;
    const webListening = !(await isPortFree(webPort));
    const apiListening = !(await isPortFree(apiPort));
    const suffix = t('status.portNotListening');
    process.stdout.write(
      `${t('status.running', {
        mode:
          state.mode === 'daemon' ? t('common.background') : t('common.foreground'),
      })}\n`,
    );
    process.stdout.write(
      `${t('status.version', {
        processVersion: state.version ?? t('common.unknown'),
        cliVersion: pkgVersion(),
      })}\n`,
    );
    process.stdout.write(
      `${t('status.pid', {
        pid: state.pid,
        apiPid: state.apiPid ?? '-',
        webPid: state.webPid ?? '-',
      })}\n`,
    );
    process.stdout.write(
      `${t('status.startedAt', { time: state.startedAt ?? t('common.unknown') })}\n`,
    );
    process.stdout.write(
      `${t('status.web', {
        url: state.webUrl ?? `http://localhost:${webPort}`,
        suffix: webListening ? '' : suffix,
      })}\n`,
    );
    process.stdout.write(
      `${t('status.api', { port: apiPort, suffix: apiListening ? '' : suffix })}\n`,
    );
    process.stdout.write(`${t('status.ws', { port: apiPort })}\n`);
    const lan = lanUrls(webPort);
    if (lan.length) {
      process.stdout.write(`${t('status.lan', { urls: lan.join(', ') })}\n`);
    }
    if (state.logFile) {
      process.stdout.write(`${t('status.log', { file: state.logFile })}\n`);
    }
  } else {
    process.stdout.write(`${state ? t('status.stale') : t('status.stopped')}\n`);
    const webFree = await isPortFree(DEFAULT_WEB_PORT);
    const apiFree = await isPortFree(API_PORT);
    process.stdout.write(
      `${t('status.ports', {
        webPort: DEFAULT_WEB_PORT,
        webState: webFree ? t('common.available') : t('common.inUse'),
        apiPort: API_PORT,
        apiState: apiFree ? t('common.available') : t('common.inUse'),
      })}\n`,
    );
    if (!webFree || !apiFree) {
      process.stdout.write(`[oteam] ${t('status.portOccupiedHint')}\n`);
    }
  }

  process.stdout.write(`${t('status.config', { file: envFile })}\n`);
  process.stdout.write(
    `${existsSync(dbFile)
      ? t('status.database', { file: dbFile, size: dbSize(dbFile) })
      : t('status.dbMissing', { file: dbFile })}\n`,
  );
  process.stdout.write(
    `${t('status.command', {
      file: join(home, 'bin', process.platform === 'win32' ? 'oteam.cmd' : 'oteam'),
    })}\n`,
  );
  process.stdout.write(
    `${t('status.sandbox', {
      backend: env.OTEAM_SANDBOX_BACKEND || 'bwrap',
      mode: env.OTEAM_SANDBOX || 'auto',
    })}\n`,
  );
}
