export default {
  'common.ok': 'ok',
  'common.timeout': 'timeout',
  'common.available': 'available',
  'common.inUse': 'in use',
  'common.foreground': 'foreground',
  'common.background': 'background',
  'common.unknown': 'unknown',
  'common.notFound': 'not found',
  'common.missingValue': '(missing)',
  'common.labelSeparator': ': ',

  'errors.invalidLang': 'Invalid language: {value}. Supported: zh, en.',
  'errors.langMissing': 'Missing value for --lang (zh|en).',
  'errors.unknownFlag': 'Unknown option: {arg} (see --help).',
  'errors.unknownCommand': 'Unknown command: {command} (see --help).',
  'errors.invalidPort': 'Invalid port: {value}.',
  'errors.nodeVersion': 'Node.js 20 or newer is required (current: {version}).',
  'errors.layoutMissing':
    'Build artifacts not found (apps/api/dist or apps/web/.next). From the repository, run `pnpm build` first.',
  'errors.nextMissing':
    'The next package was not found; the installation may be incomplete. Reinstall oteam.',
  'errors.apiPortBusy':
    'Port {port} is already in use (the API port is fixed). Stop the process and retry.',
  'errors.webPortBusy':
    'Port {port} is already in use. Specify another web port with --port.',
  'errors.portSame': 'The web port cannot be the same as the API port ({port}).',

  'help.title': 'oteam - multi-agent AI workspace',
  'help.usageTitle': 'Usage:',
  'help.commandsTitle': 'Commands:',
  'help.optionsTitle': 'Options:',
  'help.command.start': 'Start in the foreground (default)',
  'help.command.daemon': 'Run in the background, detached from the terminal',
  'help.command.stop': 'Stop the foreground or background instance',
  'help.command.status': 'Show status, URLs, PIDs, data directory and sandbox config',
  'help.command.update': 'Upgrade to the latest npm version and refresh the command',
  'help.command.doctor': 'Check the runtime environment',
  'help.option.port': 'Web port (default 5080; the API stays on 5081)',
  'help.option.noOpen': 'Do not open the browser (start)',
  'help.option.lang': 'CLI language (zh|en; default: auto-detect)',
  'help.option.help': 'Show help',
  'help.option.version': 'Show version',
  'help.config': 'Config',
  'help.configDetail': 'default ~/.oteam/oteam.env',
  'help.data': 'Data',
  'help.dataDetail': 'default ~/.oteam; daemon logs in logs/oteam.log',

  'prisma.cliMissing':
    'Prisma CLI not found (the prisma package is missing). Reinstall oteam, or run pnpm install in the repository.',
  'prisma.cliMissingDb':
    'Prisma CLI not found (the prisma package is missing); cannot initialize the database.',
  'prisma.firstRun':
    'First run: generating the Prisma client (database engines may be downloaded)...',
  'prisma.clientNotReady':
    'The Prisma client was generated but no query engine was found. Check the Prisma installation.',
  'prisma.actionFailed': 'Prisma {action} failed (exit {status}).{hint}{tail}',
  'prisma.clientAction': 'client generation',
  'prisma.dbAction': 'database initialization',
  'prisma.permissionHint':
    '\nHint: the directory is not writable. npx installs are usually writable; for npm -g installs, reinstall as the installing user or use npx.',
  'prisma.dbInit': 'Initializing/upgrading the database...',

  'sandbox.nonLinux':
    'Non-Linux platform: sandbox mode is ignored; agent tools run directly on the host (single-user use only).',
  'sandbox.disabled':
    'Sandbox disabled (backend=host or OTEAM_SANDBOX=off): agent tools run directly on the host; development use only.',
  'sandbox.dockerMissingRequired':
    'Warning: the docker sandbox is selected but the docker command was not found; agent tool calls will be rejected (OTEAM_SANDBOX=required).',
  'sandbox.dockerMissingFallback':
    'Warning: the docker sandbox is selected but the docker command was not found; agent tools fall back to the host backend (not a security boundary).',
  'sandbox.dockerEnabled':
    'Docker sandbox enabled: make sure the image oteamai/oteamos is present locally (docker pull oteamai/oteamos).',
  'sandbox.bwrapMissingRequired':
    'Warning: bubblewrap (bwrap) was not found; with OTEAM_SANDBOX=required agent tool calls will be rejected. Install bubblewrap or set OTEAM_SANDBOX=auto/off.',
  'sandbox.bwrapMissingFallback':
    'Warning: bubblewrap (bwrap) was not found; agent tools fall back to the host backend (not a security boundary). Install bubblewrap or configure the docker sandbox backend.',
  'sandbox.bwrapAvailable': 'bubblewrap sandbox is available.',

  'setup.created': 'Created command: {wrapper}',
  'setup.pathAdded':
    'Added {binDir} to PATH ({rcFile}); open a new terminal or run `source {rcFile}` to use `oteam`.',
  'setup.windowsPath': 'Add {binDir} to your user PATH to run `oteam`.',

  'start.dataDir': 'Data directory: {home}',
  'start.configFile': 'Config file: {file}',
  'start.starting': 'Starting: API http://127.0.0.1:{apiPort}, Web {webUrl}',
  'start.firstRunHint':
    'The first start initializes the database and may take a while...',
  'start.readyTimeout':
    'Timed out waiting for readiness (web={web}, api={api}). Check the logs above or open {url} manually.',
  'start.ready': 'Ready: {url}',
  'start.ctrlC': 'Press Ctrl+C to stop.',
  'start.readyDaemon': 'Ready in the background: {url}',
  'start.daemonStopHint': 'Stop: oteam stop',
  'start.browserOpenFailed':
    'Could not open the browser automatically; open the URL above manually.',
  'start.stateWriteFailed': 'Could not write the runtime state file: {message}',

  'daemon.alreadyRunning':
    'oteam is already running (PID {pid}{url}). Run `oteam stop` first.',
  'daemon.apiPortBusy': 'Port {port} is already in use (the API port is fixed).',
  'daemon.webPortBusy':
    'Port {port} is already in use. Specify another web port with --port.',
  'daemon.ready': 'Started in the background (PID {pid})',
  'daemon.web': 'Web: {url}',
  'daemon.api': 'API: http://127.0.0.1:{port}',
  'daemon.log': 'Log: {file}',
  'daemon.stopHint': 'Stop: oteam stop',
  'daemon.notReady': 'Background start did not become ready. See the log: {logFile}',
  'daemon.stillRunning': 'The process is still running; run `oteam status` to check.',

  'stop.noStateOccupied':
    'No runtime state file found, but ports {ports} are in use; it may not be oteam (or an older version). Stop it manually.',
  'stop.notRunning': 'oteam is not running.',
  'stop.staleCleaned': 'oteam is not running (stale state file removed).',
  'stop.stopping': 'Stopping oteam ({mode}, Web {webPort} / API {apiPort})...',
  'stop.stopped': 'oteam stopped.',
  'stop.partialFailure': 'Some processes could not be stopped: {pids}',

  'status.title': 'oteam {version}  Data directory: {home}',
  'status.running': 'Status: running ({mode})',
  'status.version': 'Version: {processVersion} (process); {cliVersion} (command)',
  'status.pid': 'PID: {pid} (launcher)  API {apiPid}  Web {webPid}',
  'status.startedAt': 'Started: {time}',
  'status.web': 'Web: {url}{suffix}',
  'status.api': 'API: http://127.0.0.1:{port}/api{suffix}',
  'status.ws': 'WebSocket: ws://127.0.0.1:{port}/ws',
  'status.portNotListening': ' (port not listening)',
  'status.lan': 'LAN: {urls}',
  'status.log': 'Log: {file}',
  'status.stopped': 'Status: not running',
  'status.stale': 'Status: not running (stale state file)',
  'status.ports': 'Ports: Web {webPort} {webState}; API {apiPort} {apiState}',
  'status.portOccupiedHint':
    'Hint: the port is in use but no runtime state exists; it may not have been started by this tool.',
  'status.config': 'Config: {file}',
  'status.database': 'Database: {file} ({size})',
  'status.dbMissing': 'Database: {file} (not created)',
  'status.command': 'Command: {file}',
  'status.sandbox': 'Sandbox: backend={backend}, OTEAM_SANDBOX={mode}',

  'update.npmMissing': 'npm was not found; cannot check for updates.',
  'update.queryFailed': 'Could not query the latest version (check your network).',
  'update.queryFailedDetail': 'Could not query the latest version: {detail}',
  'update.invalidVersion': 'Could not parse the latest version from npm output.',
  'update.npxMissing': 'npx was not found; cannot download the new version.',
  'update.upToDate': 'Already on the latest version {version}.',
  'update.currentNewer':
    'Current version {current} is newer than npm latest {latest}; skipping download.',
  'update.downloading': 'Downloading {latest} (current {current})...',
  'update.downloadFailed':
    'Failed to download the latest version. Check your network and retry.',
  'update.locateFailed':
    'The latest version was downloaded but its install directory was not found; run `npx -y @oteam-ai/oteam@{latest}` once to refresh the command.',
  'update.updated': 'Updated to {latest} ({target}).',
  'update.runningHint':
    'An instance is running; run `oteam stop` and start again to use the new version.',

  'doctor.title': 'oteam {version}  ({root})',
  'doctor.node': 'Node.js',
  'doctor.nodeRequired': ' (requires >= 20)',
  'doctor.layout': 'Build artifacts',
  'doctor.layoutMissing':
    'missing (run pnpm build in the repository; reinstall if corrupted)',
  'doctor.home': 'Data directory',
  'doctor.notWritable': ' (not writable: {message})',
  'doctor.database': 'SQLite database',
  'doctor.databaseDetail': '{file} ({size} KB)',
  'doctor.dbNotCreated': '{file} not created yet (created on first start)',
  'doctor.config': 'Config file',
  'doctor.userCommand': 'User command',
  'doctor.userCommandMissing': 'not created (created on first start)',
  'doctor.path': 'PATH',
  'doctor.pathPresent': 'contains {binDir}',
  'doctor.pathMissing':
    '{binDir} is not in the current PATH (open a new terminal or source your shell config)',
  'doctor.prismaCli': 'Prisma CLI',
  'doctor.prismaClient': 'Prisma client',
  'doctor.generated': 'generated',
  'doctor.notGenerated': 'not generated (generated on first start)',
  'doctor.piSdk': 'Pi SDK',
  'doctor.piSdkEnv': 'PI_SDK_PATH={path}',
  'doctor.piSdkMissing':
    'not installed (required by the default pi agent; included in the npm package)',
  'doctor.bwrap': 'bubblewrap',
  'doctor.docker': 'docker',
  'doctor.sandboxConfig': 'Sandbox config',
  'doctor.sandboxConfigDetail': 'backend={backend}, OTEAM_SANDBOX={mode}',
  'doctor.sandbox': 'Sandbox',
  'doctor.nonLinuxDetail': 'non-Linux platform: agent tools run directly on the host',
  'doctor.pageindex': 'PageIndex runtime',
  'doctor.pageindexMissing':
    'not installed (knowledge document indexing unavailable; set OTEAM_PAGEINDEX_PYTHON)',
  'doctor.apiPort': 'API port',
  'doctor.webPort': 'Web port',
  'doctor.portStatus': '{port} {state}',
  'doctor.version': 'Version',
  'doctor.versionLatest':
    'current {current}, latest {latest} (upgrade: npx -y @oteam-ai/oteam@latest)',
  'doctor.versionCheckFailed':
    'could not check the latest version (offline or npm unavailable)',
  'doctor.firstRunHint':
    'The first start will generate the Prisma client and initialize the database.',

  'supervisor.startFailed': '[{name}] failed to start: {message}',
  'supervisor.exited': '[{name}] exited (code={code}, signal={signal}); stopping oteam...',
  'supervisor.stopping': 'Stopping...',

  'postinstall.failed':
    'Prisma client pre-generation failed (will retry on first start): {message}',

  'envTemplate.header':
    '# oteam runtime environment (KEY=VALUE; lines starting with # are comments; shell env vars take precedence)',
  'envTemplate.dataHome':
    '# Data directory defaults to ~/.oteam; override with OTEAM_HOME in the shell.',
  'envTemplate.sandbox':
    '# Agent tool sandbox: auto (default; falls back to host with a warning when bwrap/docker is missing) | required | off',
  'envTemplate.maxPermission': '# OTEAM_MAX_PERMISSION=workspace-write',
  'envTemplate.agentNetwork': '# OTEAM_AGENT_NETWORK=on',
  'envTemplate.cliAgents': '# OTEAM_ALLOW_CLI_AGENTS=0',
  'envTemplate.webOrigin': '# WEB_ORIGIN=http://localhost:5080',
  'envTemplate.sessionTtl': '# SESSION_TTL_DAYS=30',
  'envTemplate.piSdk': '# PI_SDK_PATH=',
  'envTemplate.pageindex': '# OTEAM_PAGEINDEX_PYTHON=',
  'envTemplate.lang':
    '# CLI language: zh | en (default: auto-detect from the shell locale)',
  'envTemplate.langHint': '# OTEAM_LANG=zh',
};
