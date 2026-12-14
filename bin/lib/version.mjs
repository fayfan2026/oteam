const VERSION_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

function coerceVersion(value) {
  if (typeof value === 'string') {
    const trimmed = value.trim().replace(/^"|"$/g, '');
    return VERSION_RE.test(trimmed) ? trimmed : null;
  }
  if (Array.isArray(value)) {
    for (let i = value.length - 1; i >= 0; i -= 1) {
      const found = coerceVersion(value[i]);
      if (found) return found;
    }
    return null;
  }
  if (value && typeof value === 'object') {
    const byVersion = coerceVersion(value.version);
    if (byVersion) return byVersion;
    return coerceVersion(value['dist-tags']?.latest);
  }
  return null;
}

/**
 * npm view output can vary by npm/registry: a JSON string, an array, an object
 * with `version`/`dist-tags`, or plain text with warning lines. Normalize it.
 */
export function parseLatestVersion(stdout) {
  const raw = String(stdout ?? '').trim();
  if (!raw) return null;
  try {
    const found = coerceVersion(JSON.parse(raw));
    if (found) return found;
  } catch {
    // fall through to line scanning
  }
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const found = coerceVersion(lines[i]);
    if (found) return found;
  }
  return null;
}

export function compareVersions(a, b) {
  const core = (value) =>
    String(value ?? '')
      .split('-')[0]
      .split('.')
      .map((part) => Number(part) || 0);
  const left = core(a);
  const right = core(b);
  for (let i = 0; i < 3; i += 1) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  if (a === b) return 0;
  return String(a).includes('-') ? -1 : 1;
}
