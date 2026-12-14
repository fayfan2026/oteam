import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { API_DIR, API_PORT, PKG_ROOT, WEB_DIR, layoutReady, pkgVersion } from './constants.mjs';
import { loadRuntimeEnv, resolveHome } from './config.mjs';
import { ensurePrismaClient, pushSchema } from './prisma.mjs';
import { isPortFree, waitForHttp } from './net.mjs';
import { openBrowser } from './browser.mjs';
import { sandboxNotice } from './sandbox.mjs';
import { createSupervisor } from './supervisor.mjs';
import { announceCommandSetup, ensureUserCommand } from './command-setup.mjs';
import { clearState, writeState } from './state.mjs';
import { t } from './i18n/index.mjs';

function resolveNextBin() {
  const requireFromRoot = createRequire(join(PKG_ROOT, 'package.json'));
  for (const base of [WEB_DIR, PKG_ROOT]) {
    try {
      return requireFromRoot.resolve('next/dist/bin/next', { paths: [base] });
    } catch {
      // try next resolution base
    }
  }
  throw new Error(t('errors.nextMissing'));
}

export async function startCommand({ port, open }) {
  if (!layoutReady()) {
    throw new Error(t('errors.layoutMissing'));
  }
  if (port === API_PORT) {
    throw new Error(t('errors.portSame', { port: API_PORT }));
  }

  const home = resolveHome();
  const { env, envFile } = loadRuntimeEnv(home);
  const mode = process.env.OTEAM_DAEMON === '1' ? 'daemon' : 'foreground';

  announceCommandSetup(
    ensureUserCommand({
      pkgRoot: PKG_ROOT,
      version: pkgVersion(),
      home,
    }),
  );

  const [apiFree, webFree] = await Promise.all([isPortFree(API_PORT), isPortFree(port)]);
  if (!apiFree) {
    throw new Error(t('errors.apiPortBusy', { port: API_PORT }));
  }
  if (!webFree) {
    throw new Error(t('errors.webPortBusy', { port }));
  }

  ensurePrismaClient({ env });
  pushSchema({ env });

  process.stdout.write(
    `[oteam] ${t('start.dataDir', { home })}\n[oteam] ${t('start.configFile', { file: envFile })}\n`,
  );
  const notice = sandboxNotice(env);
  if (notice) process.stdout.write(`[oteam] ${notice}\n`);

  const apiEnv = { ...env, PORT: String(API_PORT), WEB_PORT: String(port) };
  const bundledWorker = join(API_DIR, 'dist', 'resources', 'pageindex', 'worker.py');
  if (!apiEnv.OTEAM_PAGEINDEX_WORKER && existsSync(bundledWorker)) {
    apiEnv.OTEAM_PAGEINDEX_WORKER = bundledWorker;
  }
  const webEnv = {
    ...env,
    API_URL: `http://127.0.0.1:${API_PORT}`,
    PORT: String(port),
  };

  const supervisor = createSupervisor();
  supervisor.installSignalHandlers();
  const apiChild = supervisor.spawnLogged(
    'api',
    process.execPath,
    [join(API_DIR, 'dist', 'main.js')],
    { cwd: API_DIR, env: apiEnv },
  );
  const webChild = supervisor.spawnLogged(
    'web',
    process.execPath,
    [
      resolveNextBin(),
      'start',
      '--hostname',
      '0.0.0.0',
      '--port',
      String(port),
    ],
    { cwd: WEB_DIR, env: webEnv },
  );

  try {
    writeState(home, {
      version: pkgVersion(),
      mode,
      pid: process.pid,
      apiPid: apiChild.pid ?? null,
      webPid: webChild.pid ?? null,
      apiPort: API_PORT,
      webPort: port,
      webUrl: `http://localhost:${port}`,
      startedAt: new Date().toISOString(),
      logFile: process.env.OTEAM_DAEMON_LOG ?? null,
    });
    process.once('exit', () => clearState(home, process.pid));
  } catch (err) {
    process.stderr.write(
      `[oteam] ${t('start.stateWriteFailed', {
        message: err instanceof Error ? err.message : String(err),
      })}\n`,
    );
  }

  const url = `http://localhost:${port}`;
  process.stdout.write(
    `[oteam] ${t('start.starting', { apiPort: API_PORT, webUrl: url })}\n[oteam] ${t('start.firstRunHint')}\n`,
  );

  const abort = () => supervisor.isShuttingDown();
  const [webReady, apiReady] = await Promise.all([
    waitForHttp(url, { timeoutMs: 120000, aborted: abort }),
    waitForHttp(`http://127.0.0.1:${API_PORT}/api/agents`, {
      timeoutMs: 120000,
      aborted: abort,
    }),
  ]);
  if (supervisor.isShuttingDown()) return;
  if (!webReady || !apiReady) {
    process.stdout.write(
      `[oteam] ${t('start.readyTimeout', {
        web: webReady ? t('common.ok') : t('common.timeout'),
        api: apiReady ? t('common.ok') : t('common.timeout'),
        url,
      })}\n`,
    );
    return;
  }

  if (mode === 'daemon') {
    process.stdout.write(
      `[oteam] ${t('start.readyDaemon', { url })}\n[oteam] ${t('start.daemonStopHint')}\n`,
    );
    return;
  }

  process.stdout.write(`[oteam] ${t('start.ready', { url })}\n[oteam] ${t('start.ctrlC')}\n`);
  if (open) {
    const opened = await openBrowser(url);
    if (!opened) {
      process.stdout.write(`[oteam] ${t('start.browserOpenFailed')}\n`);
    }
  }
}
