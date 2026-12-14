export default {
  'common.ok': '正常',
  'common.timeout': '超时',
  'common.available': '可用',
  'common.inUse': '被占用',
  'common.foreground': '前台',
  'common.background': '后台',
  'common.unknown': '未知',
  'common.notFound': '未找到',
  'common.missingValue': '缺失',
  'common.labelSeparator': '：',

  'errors.invalidLang': '无效语言：{value}。支持 zh、en。',
  'errors.langMissing': '缺少 --lang 取值（zh|en）。',
  'errors.unknownFlag': '未知参数：{arg}（--help 查看用法）。',
  'errors.unknownCommand': '未知命令：{command}（--help 查看用法）。',
  'errors.invalidPort': '无效端口：{value}。',
  'errors.nodeVersion': '需要 Node.js 20 或更高版本，当前 {version}。',
  'errors.layoutMissing':
    '未找到构建产物（apps/api/dist 或 apps/web/.next）。若在仓库中运行，请先执行 pnpm build。',
  'errors.nextMissing': '未找到 next 包，安装可能不完整，请重新安装 oteam。',
  'errors.apiPortBusy':
    '端口 {port} 已被占用（API 端口固定）。请先停止占用进程后重试。',
  'errors.webPortBusy': '端口 {port} 已被占用，可用 --port 指定其他 Web 端口。',
  'errors.portSame': 'Web 端口不能与 API 端口相同（{port}）。',

  'help.title': 'oteam - 多智能体 AI 工作台',
  'help.usageTitle': '用法：',
  'help.commandsTitle': '命令：',
  'help.optionsTitle': '参数：',
  'help.command.start': '前台启动（默认命令）',
  'help.command.daemon': '后台常驻运行，关闭终端仍继续',
  'help.command.stop': '停止前台或后台实例',
  'help.command.status': '查看运行状态、URL、PID、数据目录与沙箱配置',
  'help.command.update': '升级到 npm 最新版并刷新 oteam 命令',
  'help.command.doctor': '检查运行环境',
  'help.option.port': 'Web 端口，默认 5080（API 固定 5081）',
  'help.option.noOpen': '启动后不自动打开浏览器（start）',
  'help.option.lang': 'CLI 语言（zh|en；默认自动检测）',
  'help.option.help': '显示帮助',
  'help.option.version': '显示版本',
  'help.config': '配置',
  'help.configDetail': '默认 ~/.oteam/oteam.env',
  'help.data': '数据',
  'help.dataDetail': '默认 ~/.oteam；后台日志 logs/oteam.log',

  'prisma.cliMissing':
    '未找到 Prisma CLI（prisma 包缺失）。请重新安装 oteam，或在仓库中运行 pnpm install。',
  'prisma.cliMissingDb': '未找到 Prisma CLI（prisma 包缺失），无法初始化数据库。',
  'prisma.firstRun':
    '首次运行：正在生成 Prisma client（可能需要下载数据库引擎）...',
  'prisma.clientNotReady':
    'Prisma client 生成完成但未找到查询引擎，请检查 Prisma 安装。',
  'prisma.actionFailed': 'Prisma {action} 失败（exit {status}）。{hint}{tail}',
  'prisma.clientAction': 'client 生成',
  'prisma.dbAction': '数据库初始化',
  'prisma.permissionHint':
    '\n提示：当前目录无写入权限。npx 安装目录通常可写；若是 npm -g 安装，请用安装时的用户权限重新安装，或改用 npx 运行。',
  'prisma.dbInit': '正在初始化/升级数据库...',

  'sandbox.nonLinux':
    '非 Linux 平台：沙箱模式被忽略，agent 工具直接在宿主机运行（仅建议单用户使用）。',
  'sandbox.disabled':
    '沙箱已关闭（backend=host 或 OTEAM_SANDBOX=off）：agent 工具直接在宿主机运行，仅建议开发环境使用。',
  'sandbox.dockerMissingRequired':
    '警告：选择了 docker 沙箱但未找到 docker 命令，agent 工具调用将被拒绝（OTEAM_SANDBOX=required）。',
  'sandbox.dockerMissingFallback':
    '警告：选择了 docker 沙箱但未找到 docker 命令，agent 工具将回退到 host 后端（不是安全边界）。',
  'sandbox.dockerEnabled':
    'docker 沙箱已启用：请确认本地已拉取镜像 oteamai/oteamos（docker pull oteamai/oteamos）。',
  'sandbox.bwrapMissingRequired':
    '警告：未找到 bubblewrap（bwrap），OTEAM_SANDBOX=required 时 agent 工具调用将被拒绝。可安装 bubblewrap，或改用 OTEAM_SANDBOX=auto/off。',
  'sandbox.bwrapMissingFallback':
    '警告：未找到 bubblewrap（bwrap），agent 工具将回退到 host 后端运行（不是安全边界）。建议安装 bubblewrap 或配置 docker 沙箱后端。',
  'sandbox.bwrapAvailable': 'bubblewrap 沙箱可用。',

  'setup.created': '已创建命令：{wrapper}',
  'setup.pathAdded':
    '已将 {binDir} 加入 PATH（{rcFile}）：新终端或执行 source {rcFile} 后可直接运行 oteam。',
  'setup.windowsPath': '请将 {binDir} 加入用户 PATH 后即可直接运行 oteam。',

  'start.dataDir': '数据目录：{home}',
  'start.configFile': '配置文件：{file}',
  'start.starting': '正在启动：API http://127.0.0.1:{apiPort}，Web {webUrl}',
  'start.firstRunHint': '首次启动需要初始化数据库，可能需要数十秒...',
  'start.readyTimeout':
    '等待就绪超时（web={web}，api={api}），请查看上方日志或手动访问 {url}',
  'start.ready': '已就绪：{url}',
  'start.ctrlC': '按 Ctrl+C 停止。',
  'start.readyDaemon': '已就绪（后台）：{url}',
  'start.daemonStopHint': '停止：oteam stop',
  'start.browserOpenFailed': '未能自动打开浏览器，请手动访问上面的地址。',
  'start.stateWriteFailed': '无法写入运行状态文件：{message}',

  'daemon.alreadyRunning':
    'oteam 已在运行（PID {pid}{url}）。请先执行 oteam stop。',
  'daemon.apiPortBusy': '端口 {port} 已被占用（API 端口固定）。',
  'daemon.webPortBusy': '端口 {port} 已被占用，可用 --port 指定其他 Web 端口。',
  'daemon.ready': '已在后台启动（PID {pid}）',
  'daemon.web': 'Web：{url}',
  'daemon.api': 'API：http://127.0.0.1:{port}',
  'daemon.log': '日志：{file}',
  'daemon.stopHint': '停止：oteam stop',
  'daemon.notReady': '后台启动未就绪，请查看日志：{logFile}',
  'daemon.stillRunning': '进程仍在运行，可执行 oteam status 查看状态。',

  'stop.noStateOccupied':
    '未找到运行状态文件，但端口 {ports} 被占用；可能不是 oteam 启动（或为旧版本），请手动停止。',
  'stop.notRunning': 'oteam 未在运行。',
  'stop.staleCleaned': 'oteam 未在运行（已清理过期状态文件）。',
  'stop.stopping': '正在停止 oteam（{mode}，Web {webPort} / API {apiPort}）...',
  'stop.stopped': 'oteam 已停止。',
  'stop.partialFailure': '部分进程未能停止：{pids}',

  'status.title': 'oteam {version}  数据目录：{home}',
  'status.running': '状态：运行中（{mode}）',
  'status.version': '版本：{processVersion}（进程）；{cliVersion}（当前命令）',
  'status.pid': 'PID：{pid}（launcher）  API {apiPid}  Web {webPid}',
  'status.startedAt': '启动时间：{time}',
  'status.web': 'Web：{url}{suffix}',
  'status.api': 'API：http://127.0.0.1:{port}/api{suffix}',
  'status.ws': 'WebSocket：ws://127.0.0.1:{port}/ws',
  'status.portNotListening': '（端口未监听）',
  'status.lan': '局域网：{urls}',
  'status.log': '日志：{file}',
  'status.stopped': '状态：未运行',
  'status.stale': '状态：未运行（状态文件已过期）',
  'status.ports': '端口：Web {webPort} {webState}；API {apiPort} {apiState}',
  'status.portOccupiedHint':
    '提示：端口被占用但无运行状态，可能不是本工具启动。',
  'status.config': '配置：{file}',
  'status.database': '数据库：{file}（{size}）',
  'status.dbMissing': '数据库：{file}（未创建）',
  'status.command': '命令：{file}',
  'status.sandbox': '沙箱：backend={backend}，OTEAM_SANDBOX={mode}',

  'update.npmMissing': '未找到 npm，无法检查更新。',
  'update.queryFailed': '无法查询最新版本（请检查网络）。',
  'update.queryFailedDetail': '无法查询最新版本：{detail}',
  'update.invalidVersion': '无法解析 npm 返回的最新版本。',
  'update.npxMissing': '未找到 npx，无法下载新版本。',
  'update.upToDate': '已是最新版本 {version}。',
  'update.currentNewer':
    '当前版本 {current} 高于 npm 最新版 {latest}，跳过下载。',
  'update.downloading': '正在下载最新版本 {latest}（当前 {current}）...',
  'update.downloadFailed': '下载最新版本失败，请检查网络后重试。',
  'update.locateFailed':
    '最新版已下载，但未定位到安装目录；请执行一次 npx -y @oteam-ai/oteam@{latest} 以刷新命令。',
  'update.updated': '已更新到 {latest}（{target}）。',
  'update.runningHint':
    '当前有运行中的实例；执行 oteam stop 后重新启动即可使用新版本。',

  'doctor.title': 'oteam {version}  ({root})',
  'doctor.node': 'Node.js',
  'doctor.nodeRequired': '（需要 >= 20）',
  'doctor.layout': '构建产物',
  'doctor.layoutMissing':
    '缺失（仓库内运行需先 pnpm build；安装损坏请重新安装）',
  'doctor.home': '数据目录',
  'doctor.notWritable': '（不可写：{message}）',
  'doctor.database': 'SQLite 数据库',
  'doctor.databaseDetail': '{file}（{size} KB）',
  'doctor.dbNotCreated': '{file} 尚未创建（首次启动自动创建）',
  'doctor.config': '配置文件',
  'doctor.userCommand': '用户命令',
  'doctor.userCommandMissing': '未创建（首次启动自动创建）',
  'doctor.path': 'PATH',
  'doctor.pathPresent': '已包含 {binDir}',
  'doctor.pathMissing':
    '{binDir} 尚未在当前 PATH（新终端或 source 配置后生效）',
  'doctor.prismaCli': 'Prisma CLI',
  'doctor.prismaClient': 'Prisma client',
  'doctor.generated': '已生成',
  'doctor.notGenerated': '未生成（首次启动自动生成）',
  'doctor.piSdk': 'Pi SDK',
  'doctor.piSdkEnv': 'PI_SDK_PATH={path}',
  'doctor.piSdkMissing': '未安装（默认 pi agent 需要；npm 发布包自带）',
  'doctor.bwrap': 'bubblewrap',
  'doctor.docker': 'docker',
  'doctor.sandboxConfig': '沙箱配置',
  'doctor.sandboxConfigDetail': 'backend={backend}，OTEAM_SANDBOX={mode}',
  'doctor.sandbox': '沙箱',
  'doctor.nonLinuxDetail': '非 Linux 平台：agent 工具直接在宿主机运行',
  'doctor.pageindex': 'PageIndex 运行时',
  'doctor.pageindexMissing':
    '未安装（知识库文档索引不可用；可用 OTEAM_PAGEINDEX_PYTHON 指定）',
  'doctor.apiPort': 'API 端口',
  'doctor.webPort': 'Web 端口',
  'doctor.portStatus': '{port} {state}',
  'doctor.version': '版本',
  'doctor.versionLatest':
    '当前 {current}，最新 {latest}（升级：npx -y @oteam-ai/oteam@latest）',
  'doctor.versionCheckFailed': '无法查询最新版本（尚未发布或离线）',
  'doctor.firstRunHint': '首次启动会自动生成 Prisma client 并初始化数据库。',

  'supervisor.startFailed': '[{name}] 启动失败：{message}',
  'supervisor.exited':
    '[{name}] 进程退出（code={code}，signal={signal}），正在停止 oteam...',
  'supervisor.stopping': '正在停止...',

  'postinstall.failed':
    'Prisma client 预生成失败（首次启动时会重试）：{message}',

  'envTemplate.header':
    '# oteam 运行配置（KEY=VALUE，行首 # 为注释；shell 中的同名环境变量优先）',
  'envTemplate.dataHome':
    '# 数据目录默认为 ~/.oteam，可在 shell 中通过 OTEAM_HOME 覆盖。',
  'envTemplate.sandbox':
    '# Agent 工具沙箱：auto（默认；缺少 bwrap/docker 时回退 host 并告警）| required | off',
  'envTemplate.maxPermission': '# OTEAM_MAX_PERMISSION=workspace-write',
  'envTemplate.agentNetwork': '# OTEAM_AGENT_NETWORK=on',
  'envTemplate.cliAgents': '# OTEAM_ALLOW_CLI_AGENTS=0',
  'envTemplate.webOrigin': '# WEB_ORIGIN=http://localhost:5080',
  'envTemplate.sessionTtl': '# SESSION_TTL_DAYS=30',
  'envTemplate.piSdk': '# PI_SDK_PATH=',
  'envTemplate.pageindex': '# OTEAM_PAGEINDEX_PYTHON=',
  'envTemplate.lang': '# CLI 语言：zh | en（默认按 shell locale 自动检测）',
  'envTemplate.langHint': '# OTEAM_LANG=zh',
};
