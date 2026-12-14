import { normalizeLocale, setLocale } from './i18n/index.mjs';
import { readEnvValueQuietly, resolveHome } from './config.mjs';

function systemLocale() {
  for (const key of ['LC_ALL', 'LC_MESSAGES', 'LANG']) {
    const raw = process.env[key];
    if (!raw) continue;
    const normalized = normalizeLocale(raw);
    if (normalized) return normalized;
  }
  return null;
}

function baseLocale() {
  const fromEnv = normalizeLocale(process.env.OTEAM_LANG);
  if (fromEnv) return fromEnv;
  const fromFile = normalizeLocale(readEnvValueQuietly(resolveHome(), 'OTEAM_LANG'));
  if (fromFile) return fromFile;
  return systemLocale() ?? 'en';
}

export function resolveLocale(cliLang) {
  if (cliLang === undefined) return { locale: baseLocale() };
  const normalized = normalizeLocale(cliLang);
  if (!normalized) return { locale: baseLocale(), invalid: cliLang };
  return { locale: normalized };
}

export function configureLocale(cliLang) {
  const resolved = resolveLocale(cliLang);
  setLocale(resolved.locale);
  return resolved;
}
