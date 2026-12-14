import { spawn } from 'node:child_process';
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  statSync,
  writeSync,
} from 'node:fs';
import { join } from 'node:path';
import { API_PORT, PKG_ROOT } from './constants.mjs';
import { loadRuntimeEnv, resolveHome } from './config.mjs';
import { isPortFree, waitForHttp } from './net.mjs';
import { clearState, isPidAlive, readState } from './state.mjs';
import { getLocale, t } from './i18n/index.mjs';

const ROTATE_BYTES = 5 * 1024 * 1024;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function daemonCommand({ port }) {
  const home = resolveHome();
  const existing = readState(home);
  if (existing && isPidAlive(existing.pid)) {
    const urlPart = existing.webUrl ? `, ${existing.webUrl}` : '';
    throw new Error(
      t('daemon.alreadyRunning', { pid: existing.pid, url: urlPart }),
    );
  }
  clearState(home);

  const [apiFree, webFree] = await Promise.all([isPortFree(API_PORT), isPortFree(port)]);
  if (!apiFree) {
    throw new Error(t('daemon.apiPortBusy', { port: API_PORT }));
  }
  if (!webFree) {
    throw new Error(t('daemon.webPortBusy', { port }));
  }

  const { env } = loadRuntimeEnv(home);
  const logDir = join(home, 'logs');
  mkdirSync(logDir, { recursive: true, mode: 0o700 });
  const logFile = join(logDir, 'oteam.log');
  if (existsSync(logFile) && statSync(logFile).size > ROTATE_BYTES) {
    try {
      renameSync(logFile, `${logFile}.1`);
    } catch {
      // keep appending if rotation fails
    }
  }

  const fd = openSync(logFile, 'a');
  writeSync(fd, `\n=== oteam daemon start ${new Date().toISOString()} ===\n`);
  const child = spawn(
    process.execPath,
    [join(PKG_ROOT, 'bin', 'oteam.mjs'), 'start', '--port', String(port), '--no-open'],
    {
      cwd: PKG_ROOT,
      detached: true,
      windowsHide: true,
      stdio: ['ignore', fd, fd],
      env: {
        ...env,
        OTEAM_LANG: getLocale(),
        OTEAM_DAEMON: '1',
        OTEAM_DAEMON_LOG: logFile,
      },
    },
  );
  closeSync(fd);
  child.unref();

  const webUrl = `http://localhost:${port}`;
  const apiUrl = `http://127.0.0.1:${API_PORT}/api/agents`;
  const deadline = Date.now() + 120000;
  let ready = false;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) break;
    const web = await waitForHttp(webUrl, { timeoutMs: 1500 });
    const api = web ? await waitForHttp(apiUrl, { timeoutMs: 1500 }) : false;
    if (web && api) {
      ready = true;
      break;
    }
    await sleep(500);
  }

  if (ready) {
    const state = readState(home);
    process.stdout.write(
      `[oteam] ${t('daemon.ready', { pid: state?.pid ?? child.pid })}\n` +
        `[oteam] ${t('daemon.web', { url: webUrl })}\n` +
        `[oteam] ${t('daemon.api', { port: API_PORT })}\n` +
        `[oteam] ${t('daemon.log', { file: logFile })}\n` +
        `[oteam] ${t('daemon.stopHint')}\n`,
    );
    return;
  }

  process.stderr.write(`[oteam] ${t('daemon.notReady', { logFile })}\n`);
  try {
    const lines = readFileSync(logFile, 'utf8').trimEnd().split(/\r?\n/);
    process.stderr.write(`${lines.slice(-20).join('\n')}\n`);
  } catch {
    // no log content
  }
  if (child.exitCode === null) {
    process.stderr.write(`[oteam] ${t('daemon.stillRunning')}\n`);
  }
}
