#!/usr/bin/env node
import { layoutReady } from './lib/constants.mjs';
import { ensurePrismaClient } from './lib/prisma.mjs';
import { resolveLocale } from './lib/language.mjs';
import { setLocale, t } from './lib/i18n/index.mjs';

setLocale(resolveLocale().locale);

try {
  if (layoutReady()) {
    ensurePrismaClient({ env: process.env, quiet: true });
  }
} catch (err) {
  console.warn(
    `[oteam] ${t('postinstall.failed', {
      message: err instanceof Error ? err.message : String(err),
    })}`,
  );
}
process.exit(0);
