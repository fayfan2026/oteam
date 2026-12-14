import en from './en.mjs';
import zh from './zh.mjs';

const CATALOG = { en, zh };
let current = 'en';

export function normalizeLocale(value) {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase().replace(/_/g, '-');
  if (!normalized) return null;
  if (normalized === 'zh' || normalized.startsWith('zh-')) return 'zh';
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  return null;
}

export function setLocale(locale) {
  current = normalizeLocale(locale) ?? 'en';
}

export function getLocale() {
  return current;
}

export function t(key, vars) {
  let template = CATALOG[current]?.[key] ?? en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      template = template.replaceAll(`{${name}}`, String(value));
    }
  }
  return template;
}
