import { accessSync, constants, existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import { t } from './i18n/index.mjs';

export function findOnPath(command) {
  const exts =
    process.platform === 'win32'
      ? ['', ...(process.env.PATHEXT ?? '.EXE;.CMD;.BAT;.COM').split(';')].map((ext) =>
          ext.toLowerCase(),
        )
      : [''];
  for (const dir of (process.env.PATH ?? '').split(delimiter).filter(Boolean)) {
    for (const ext of exts) {
      const candidate = join(dir, command + ext);
      if (!existsSync(candidate)) continue;
      try {
        accessSync(candidate, process.platform === 'win32' ? constants.F_OK : constants.X_OK);
        return candidate;
      } catch {
        // not executable
      }
    }
  }
  return null;
}

export function sandboxNotice(env) {
  const backend = env.OTEAM_SANDBOX_BACKEND || 'bwrap';
  const mode = env.OTEAM_SANDBOX || 'auto';

  if (process.platform !== 'linux') {
    return t('sandbox.nonLinux');
  }
  if (backend === 'host' || mode === 'off') {
    return t('sandbox.disabled');
  }
  if (backend === 'docker') {
    if (!findOnPath('docker')) {
      return mode === 'required'
        ? t('sandbox.dockerMissingRequired')
        : t('sandbox.dockerMissingFallback');
    }
    return t('sandbox.dockerEnabled');
  }
  if (!findOnPath('bwrap')) {
    return mode === 'required'
      ? t('sandbox.bwrapMissingRequired')
      : t('sandbox.bwrapMissingFallback');
  }
  return t('sandbox.bwrapAvailable');
}
