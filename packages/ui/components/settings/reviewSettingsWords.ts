/**
 * Every word on Settings → Reviews (`ReviewSettingsPage`): section titles,
 * row labels and hints, the option lists, and the Power Up form's messages.
 * One module so a host (classic code review today, the Inbox next) draws the
 * same words. The rows the diff gear also draws take their names from
 * `../diffDisplayModel.ts`, and their option lists from
 * `DiffDisplayOptions.tsx`, so the gear and this page can never disagree.
 *
 * Importable from other packages as
 * `@plannotator/ui/components/settings/reviewSettingsWords`.
 */
import { modKeyWord } from '../../utils/platform';
import { DIFF_DISPLAY_LABELS } from '../diffDisplayModel';

export const REVIEW_SETTINGS_TAB_LABEL = '审阅';

export const SECTION_WORDS = {
  display: {
    title: '差异显示',
    description: '与差异上方的齿轮提供相同的选项。',
    compactDescription: '此布局会在本次会话中显示统一视图差异；你的桌面偏好保持不变。',
  },
  /** The heading of the standalone `SemanticDiffsTab` (the page's section is the Semantic changes switch). */
  semantic: {
    title: '语义差异',
    description: '标出每项更改的真实类型：移动、重命名、重新格式化、提取。',
  },
  callFlow: {
    description: '跨 git 提交的函数调用栈差异。支持 22 种语言（基于 AST，使用 Tree-sitter 构建）。',
    note: '调用流基于语法分析。它不使用类型解析或运行时跟踪，因此请将其视为导航上下文——而不是路径会被执行的证明。',
  },
  packages: {
    description: '在 package.json 和 lockfile 的差异上方显示新增、移除和更改的依赖。',
  },
  files: { title: '文件与默认值' },
} as const;

export const DISPLAY_WORDS = {
  layout: '并排或统一视图',
  layoutOptions: [
    { value: 'split' as const, label: '并排' },
    { value: 'unified' as const, label: '统一' },
  ],
  wrap: DIFF_DISPLAY_LABELS.wrap,
  lineNumbers: DIFF_DISPLAY_LABELS.lineNumbers,
  backgrounds: DIFF_DISPLAY_LABELS.backgrounds,
  backgroundStrength: DIFF_DISPLAY_LABELS.backgroundStrength,
  minimap: DIFF_DISPLAY_LABELS.minimap,
  changeMarks: DIFF_DISPLAY_LABELS.changeMarks,
  changedWords: DIFF_DISPLAY_LABELS.changedWords,
  tabSize: DIFF_DISPLAY_LABELS.tabSize,
  decreaseTabSize: DIFF_DISPLAY_LABELS.decreaseTabSize,
  increaseTabSize: DIFF_DISPLAY_LABELS.increaseTabSize,
  wholeFile: DIFF_DISPLAY_LABELS.wholeFile,
  hideWhitespace: DIFF_DISPLAY_LABELS.hideWhitespace,
} as const;

export const FONT_WORDS = {
  label: '代码字体',
  description: '差异代码行使用的字体族',
  previewText: '预览：const x = fn(42);',
  customAriaLabel: 'Custom code font name',
  customPlaceholder: '已安装字体的名称，例如 Iosevka',
  notFoundText: '未找到——差异将回退为等宽字体',
  sizeLabel: '代码字体大小',
  sizeDescription: '差异代码行的字体大小',
  sizeAuto: '自动',
  sizeReset: '重置',
} as const;

export const DIFF_FONT_OPTIONS = [
  { value: '', label: '主题默认' },
  { value: 'Fira Code', label: 'Fira Code' },
  { value: 'Hack', label: 'Hack' },
  { value: 'IBM Plex Mono', label: 'IBM Plex Mono' },
  { value: 'Inconsolata', label: 'Inconsolata' },
  { value: 'JetBrains Mono', label: 'JetBrains Mono' },
  { value: 'Red Hat Mono', label: 'Red Hat Mono' },
  { value: 'Roboto Mono', label: 'Roboto Mono' },
  { value: 'Source Code Pro', label: 'Source Code Pro' },
  { value: 'Atkinson Hyperlegible Mono', label: 'Atkinson Hyperlegible' },
];

export const HOVER_WORDS = {
  label: '悬停卡片',
  description: `将指针停在差异中的符号上，查看它的定义位置以及被谁引用。需要 ripgrep 和本地检出；搜索无结果时不显示任何内容。无论哪种情况，${modKeyWord}+单击仍会打开引用面板。`,
  delay: '指针停留多久后请求卡片',
} as const;

/**
 * The modifier gate is the platform's primary modifier: Cmd on macOS, Ctrl on
 * Windows and Linux. Labeled through modKeyWord so the control names the key
 * the reader actually has.
 */
export const TOKEN_HOVER_TRIGGER_OPTIONS = [
  { value: 'hover' as const, label: '悬停时' },
  { value: 'modifier' as const, label: `按住 ${modKeyWord}` },
  { value: 'off' as const, label: '关闭' },
];
/** SegmentedControl keys on strings, so the ms values ride as their digits. */
export type TokenHoverDelayOption = '150' | '300' | '700';
export const TOKEN_HOVER_DELAY_OPTIONS = [
  { value: '150' as const, label: '快' },
  { value: '300' as const, label: '默认' },
  { value: '700' as const, label: '慢' },
];

export const SEMANTIC_WORDS = {
  master: '语义更改',
  masterDescription: '整理新增、更改、移动和移除的函数、类及其他命名代码。默认启用。',
  moved: DIFF_DISPLAY_LABELS.moved,
  movedDescription: '将移动、重命名、重新格式化、提取和内联的代码按真实类型呈现。',
  /** Under Show moved & renamed code and Power Up while the master switch is off: they stay, greyed. */
  offWhileMasterOff: '语义更改关闭时，此项处于关闭状态。',
} as const;

export const CALL_FLOW_WORDS = { label: '调用流' } as const;

export const PACKAGE_WORDS = {
  card: '依赖包更改',
  lookup: '在 npm 上查询包',
  lookupDescription: '许可证、发布日期和每周下载量。会将发生更改的公共包名称发送到 registry.npmjs.org 和 api.npmjs.org。',
  lookupEnvOff: '关闭：PLANNOTATOR_PACKAGE_LOOKUP=0。',
} as const;

export const FILES_WORDS = {
  autoViewed: '自动标记已查看',
  autoViewedDescription: '滚动经过文件或切换到另一个文件时，将其标记为已查看。你取消查看的文件会保持未查看状态，刷新时发生更改的文件也会变为未查看。',
  git: 'Git',
  jj: 'Jujutsu',
  grouping: '默认文件分组',
  groupingDescription: '打开代码审阅时，文件树对其文件的默认分组方式',
  groupingUnavailable: '此仓库无法按 Git 状态分组（无法解析其基准分支），因此这里的审阅会按类型分组打开。该偏好仍会应用于支持它的仓库。',
  groupingOptions: [
    { value: 'sections' as const, label: '按 Git 状态' },
    { value: 'tree' as const, label: '按类型' },
  ],
  diffView: '默认差异视图',
  diffViewDescription: '打开代码审阅时显示哪些更改',
  jjDiffViewDescription: '在 Jujutsu 仓库中打开审阅时显示哪些更改',
  gitDiffViewAria: 'Default diff view (Git)',
  jjDiffViewAria: 'Default diff view (Jujutsu)',
} as const;

export const DEFAULT_DIFF_TYPE_OPTIONS = [
  // "All Changes" belongs to since-base (the flagship composite); uncommitted
  // reverts to its plain name so the two stay distinguishable side by side.
  { value: 'since-base' as const, label: '所有更改（推荐）', description: "自分支从 main 分出以来的所有内容——已提交、未提交和未跟踪的更改" },
  { value: 'local-vs-remote' as const, label: '本地分支与远程分支', description: "将你的本地分支和工作树与最近一次拉取的远程跟踪分支进行比较" },
  { value: 'uncommitted' as const, label: '未提交', description: "自上次提交以来你更改的所有内容" },
  { value: 'unstaged' as const, label: '未暂存', description: "仅显示你尚未暂存的更改" },
  { value: 'staged' as const, label: '已暂存', description: "仅显示你已暂存待提交的更改" },
  { value: 'merge-base' as const, label: '已提交的更改（PR 视图）', description: "你在此分支上提交的所有内容" },
  { value: 'all' as const, label: '所有文件（HEAD）', description: "HEAD 处的每个受跟踪文件，均显示为新增内容" },
];
// Labels match the jj diff picker (getJjContext in packages/shared/jj-core.ts).
export const JJ_DEFAULT_DIFF_TYPE_OPTIONS = [
  { value: 'jj-current', label: '当前更改', description: '仅工作副本中的更改（@）' },
  { value: 'jj-last', label: '上一个更改', description: '紧邻工作副本之前的更改（@-）' },
  { value: 'jj-line', label: '工作线', description: '自你的工作线离开主干以来的每个更改' },
  { value: 'jj-evolog', label: '演变差异', description: '当前更改的演变过程' },
  { value: 'jj-all', label: '所有文件', description: '工作副本中的每个文件，均显示为新增内容' },
] as const;

// --- Power Up ---------------------------------------------------------------

export const POWER_UP_PROVIDER_NAMES = { jev: 'Jev', clef: 'Clef', openai: 'OpenAI Decisions', custom: '自定义' } as const;
export type PowerUpProvider = keyof typeof POWER_UP_PROVIDER_NAMES;
export type PowerUpFailure = 'missing' | 'invalidUrl' | 'refused' | 'noCredit' | 'noAnswer';

export const PROVIDER_SETTINGS = {
  jev: { title: 'Jev 密钥', credential: 'Jev 密钥', label: 'TypeSafe API 密钥', hint: '粘贴你 TypeSafe 账户中的密钥', modelHint: 'Jev 运行在你的 TypeSafe 账户上。' },
  clef: { title: 'Workers AI', credential: 'Clef 令牌', label: 'Workers AI 令牌', hint: '你的 Cloudflare 账户 ID 和 Workers AI 令牌', modelHint: 'Clef 运行在你的 Cloudflare 账户上。' },
  openai: { title: 'OpenAI 密钥', credential: 'OpenAI API 密钥', label: 'OpenAI API 密钥', hint: '粘贴 OpenAI 项目 API 密钥', modelHint: 'OpenAI Decisions 运行在你的 OpenAI API 项目上。' },
  custom: { title: '自定义端点', credential: '自定义端点密钥', label: '自定义 API 密钥', hint: '端点 URL、可选模型、认证头和 API 密钥', modelHint: '你自己的服务器（前提是使用与 Jev 相同的 API）。' },
} satisfies Record<PowerUpProvider, { title: string; credential: string; label: string; hint: string; modelHint: string }>;

export const POWER_UP_WORDS = {
  label: 'Power Up',
  model: '模型',
  motion: '动效',
  motionDescription: "流动会缓慢移动色带。此项为实验性功能：滚动时会牺牲一些流畅度。两者都会遵循系统的“减少动态效果”设置。",
  motionOptions: [
    { value: 'still' as const, label: '静止' },
    { value: 'stream' as const, label: '流动' },
  ],
  unavailable: '此审阅宿主无法保存密钥。',
  envModel: (summary: string) => `${summary} · 通过环境变量配置`,
  envKey: '由 PLANNOTATOR_OPINION_API_KEY 提供',
  apiKey: 'API 密钥',
  accountIdCaption: '账户 ID',
  accountIdLabel: 'Cloudflare 账户 ID',
  tokenCaption: '令牌',
  endpointCaption: '端点 URL',
  endpointLabel: '自定义端点 URL',
  modelCaption: '模型（可选）',
  modelLabel: '自定义模型',
  authCaption: '认证',
  authLabel: '认证头',
  authOptions: [
    { value: 'bearer' as const, label: 'Bearer' },
    { value: 'api-key' as const, label: 'Api-Key' },
  ],
  remove: '移除',
  checking: '检查中…',
  saved: '已保存',
  checkAndSave: '检查并保存',
  keptHere: '保存在此计算机上',
  addAccountId: '添加你的账户 ID',
  addToken: '添加你的令牌',
  addApiKey: '添加你的 API 密钥',
  addEndpoint: '添加端点 URL',
  invalidUrl: '请输入 http 或 https 端点 URL',
} as const;

/** Jev and Custom speak the systemone contract, so only they go to an endpoint the person chose. */
export function takesEndpoint(provider: PowerUpProvider): boolean {
  return provider === 'jev' || provider === 'custom';
}

export function targetName(provider: PowerUpProvider, endpoint: string | null): string {
  if (takesEndpoint(provider) && endpoint) return endpoint;
  return POWER_UP_PROVIDER_NAMES[provider];
}

function footerTarget(provider: PowerUpProvider, endpoint: string | null): string {
  if (provider === 'custom' && !endpoint) return '你的自定义端点';
  return targetName(provider, endpoint);
}

export function powerUpFooter(provider: PowerUpProvider, endpoint: string | null): string {
  return `你的密钥，你的账户；代码会发送到 ${footerTarget(provider, endpoint)}。只会发送引擎询问的函数，绝不会发送仓库的其他部分。`;
}

export function powerUpDescription(configured: boolean): string {
  const suffix = configured
    ? '开启后，每个语义差异都会得到二次检查。'
    : '在下方添加密钥以开启。';
  return `模型会对引擎无法自行标记的更改进行二次检查。${suffix}`;
}

export function addKeyHint(provider: PowerUpProvider, endpoint: string | null): string {
  if (!takesEndpoint(provider) || !endpoint) return PROVIDER_SETTINGS[provider].hint;
  return provider === 'custom' ? `${endpoint} 的密钥和认证` : `粘贴 ${endpoint} 的密钥`;
}

export function missingKeyText(provider: PowerUpProvider, endpoint: string | null): string {
  if (provider === 'custom' || (provider === 'jev' && endpoint)) return POWER_UP_WORDS.addApiKey;
  return `添加你的 ${PROVIDER_SETTINGS[provider].label}`;
}

export function failureText(provider: PowerUpProvider, failure: PowerUpFailure, endpoint: string | null): string {
  const name = targetName(provider, endpoint);
  if (failure === 'missing') return missingKeyText(provider, endpoint);
  if (failure === 'invalidUrl') return POWER_UP_WORDS.invalidUrl;
  if (failure === 'refused') return `${name} 拒绝了这个${provider === 'clef' ? '令牌' : '密钥'}`;
  if (failure === 'noCredit') return `这个 ${name} 账户已无额度`;
  return `${name} 没有响应。请稍后再试。`;
}

export function customTargetSummary(endpoint: string | null, model: string | null): string | null {
  if (!endpoint && !model) return null;
  const host = endpoint ?? 'Jev';
  return model ? `${host} · ${model}` : host;
}

export function nextKeyLabel(provider: PowerUpProvider, endpoint: string | null): string {
  if (takesEndpoint(provider) && endpoint) return `${endpoint} 的密钥`;
  return PROVIDER_SETTINGS[provider].credential;
}

export function providerDefaultHint(provider: PowerUpProvider, endpoint: string | null, model: string | null): string {
  const fallback = PROVIDER_SETTINGS[provider].modelHint;
  if (!takesEndpoint(provider)) return fallback;
  return customTargetSummary(endpoint, model) ?? fallback;
}

export function keepsPoweringUp(active: string, provider: PowerUpProvider, endpoint: string | null): string {
  return `在 ${nextKeyLabel(provider, endpoint)} 生效之前，${active} 会继续尝试 Power Up。`;
}

export function keyWorks(ms: number): string {
  return `✓ 密钥可用 · ${ms} ms`;
}

export function saveButtonLabel(checking: boolean, saved: boolean, complete: boolean): string {
  if (checking) return POWER_UP_WORDS.checking;
  return saved && !complete ? POWER_UP_WORDS.saved : POWER_UP_WORDS.checkAndSave;
}

export function rowTitle(provider: PowerUpProvider, endpoint: string | null): string {
  if (provider === 'jev' && endpoint) return POWER_UP_WORDS.apiKey;
  return PROVIDER_SETTINGS[provider].title;
}
