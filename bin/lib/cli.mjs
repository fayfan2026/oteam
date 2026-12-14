import { DEFAULT_WEB_PORT, pkgVersion } from './constants.mjs';
import { normalizeLocale, t } from './i18n/index.mjs';
import { configureLocale } from './language.mjs';
import { startCommand } from './start.mjs';
import { doctorCommand } from './doctor.mjs';
import { daemonCommand } from './daemon.mjs';
import { stopCommand } from './stop.mjs';
import { statusCommand } from './status.mjs';
import { updateCommand } from './update.mjs';

function helpText() {
  return [
    t('help.title'),
    '',
    t('help.usageTitle'),
    '  oteam [start] [--port <port>] [--no-open]',
    '  oteam daemon [--port <port>]',
    '  oteam stop',
    '  oteam status',
    '  oteam update',
    '  oteam doctor',
    '  oteam --version',
    '',
    t('help.commandsTitle'),
    `  start     ${t('help.command.start')}`,
    `  daemon    ${t('help.command.daemon')}`,
    `  stop      ${t('help.command.stop')}`,
    `  status    ${t('help.command.status')}`,
    `  update    ${t('help.command.update')}`,
    `  doctor    ${t('help.command.doctor')}`,
    '',
    t('help.optionsTitle'),
    `  -p, --port <n>   ${t('help.option.port')}`,
    `  --no-open        ${t('help.option.noOpen')}`,
    `  --lang <zh|en>   ${t('help.option.lang')}`,
    `  -h, --help       ${t('help.option.help')}`,
    `  -v, --version    ${t('help.option.version')}`,
    '',
    `${t('help.config')}${t('common.labelSeparator')}$OTEAM_HOME/oteam.env (${t('help.configDetail')})`,
    `${t('help.data')}${t('common.labelSeparator')}$OTEAM_HOME (${t('help.dataDetail')})`,
  ].join('\n');
}

/** Finds --lang before full parsing so parse errors are localized too. */
function scanLang(argv) {
  let found;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--lang') found = argv[i + 1] ?? null;
    else if (arg.startsWith('--lang=')) found = arg.slice('--lang='.length);
  }
  return found;
}

function parseArgs(argv) {
  const opts = {
    command: 'start',
    port: DEFAULT_WEB_PORT,
    open: true,
    help: false,
    version: false,
    lang: null,
  };
  let commandSet = false;
  const rest = [...argv];

  while (rest.length) {
    const arg = rest.shift();
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
      continue;
    }
    if (arg === '-v' || arg === '--version') {
      opts.version = true;
      continue;
    }
    if (arg === '--no-open') {
      opts.open = false;
      continue;
    }
    if (arg === '--lang' || arg.startsWith('--lang=')) {
      const raw = arg.startsWith('--lang=') ? arg.slice('--lang='.length) : rest.shift();
      if (raw === undefined) throw new Error(t('errors.langMissing'));
      const normalized = normalizeLocale(raw);
      if (!normalized) throw new Error(t('errors.invalidLang', { value: raw }));
      opts.lang = normalized;
      continue;
    }
    if (arg === '-p' || arg === '--port' || arg.startsWith('--port=')) {
      const raw = arg.startsWith('--port=') ? arg.slice('--port='.length) : rest.shift();
      const port = Number(raw);
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error(
          t('errors.invalidPort', { value: raw ?? t('common.missingValue') }),
        );
      }
      opts.port = port;
      continue;
    }
    if (arg.startsWith('-')) {
      throw new Error(t('errors.unknownFlag', { arg }));
    }
    if (!commandSet) {
      opts.command = arg;
      commandSet = true;
      continue;
    }
    throw new Error(t('errors.unknownCommand', { command: arg }));
  }

  return opts;
}

export async function main(argv) {
  const resolved = configureLocale(scanLang(argv));
  if (resolved.invalid !== undefined) {
    const value = resolved.invalid;
    throw new Error(
      value === null || value === ''
        ? t('errors.langMissing')
        : t('errors.invalidLang', { value }),
    );
  }

  const opts = parseArgs(argv);
  if (opts.help) {
    process.stdout.write(`${helpText()}\n`);
    return;
  }
  if (opts.version) {
    process.stdout.write(`${pkgVersion()}\n`);
    return;
  }

  const major = Number(process.versions.node.split('.')[0]);
  if (major < 20) {
    throw new Error(t('errors.nodeVersion', { version: process.version }));
  }

  switch (opts.command) {
    case 'start':
      await startCommand(opts);
      return;
    case 'daemon':
      await daemonCommand({ port: opts.port });
      return;
    case 'stop':
      await stopCommand();
      return;
    case 'status':
      await statusCommand();
      return;
    case 'update':
      await updateCommand();
      return;
    case 'doctor':
      await doctorCommand();
      return;
    default:
      throw new Error(t('errors.unknownCommand', { command: opts.command }));
  }
}
