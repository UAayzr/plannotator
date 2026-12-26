import type { SemanticTarget } from './blockTargeting';
import type { VimRestorableState } from './vimNavigation';
import type { VimHudCommand } from './vimHud';

const CURSOR_DESCRIPTORS: Partial<
  Record<VimHudCommand['actionId'], string>
> = {
  moveDown: '下一行',
  moveUp: '上一行',
  lineStart: '行首',
  lineEnd: '行尾',
  wordForward: '下一个词',
  wordBackward: '上一个词',
  wordEnd: '词尾',
  previousTextBlock: '上一段文本',
  nextTextBlock: '下一段文本',
  documentStart: '文档开头',
  documentEnd: '文档结尾',
};

const VISUAL_DESCRIPTORS: Partial<
  Record<VimHudCommand['actionId'], string>
> = {
  visual: '选择起点',
  visualBlock: '块范围',
  wordForward: '下一个词',
  wordBackward: '上一个词',
  wordEnd: '精确词元',
  lineStart: '到行首',
  lineEnd: '到行尾',
  moveDown: '下一行',
  moveUp: '上一行',
  previousTextBlock: '上一个块',
  nextTextBlock: '下一个块',
  swapSelectionEnds: '已交换两端',
};

type VimReticleSemanticTarget = Pick<SemanticTarget, 'kind' | 'label'>;

function semanticDescriptor(target: VimReticleSemanticTarget): string {
  switch (target.kind) {
    case 'code':
      return '代码';
    case 'math':
      return '公式';
    case 'table':
      return '表格';
    case 'row':
      return '行';
    case 'cell':
      return '单元格';
    case 'group':
      return target.label.toUpperCase();
    case 'inline':
    case 'block':
      return (target.label.split(':')[0] || target.kind).toUpperCase();
  }
}

function cursorDescriptor(command: VimHudCommand | null): string {
  if (!command) return '文本';
  if (command.actionId === 'moveOut' || command.actionId === 'refine') {
    const characterMotion = command.context === 'text' || command.context === 'visual';
    if (command.actionId === 'moveOut') {
      return characterMotion ? '上一个字符' : '文本';
    }
    return characterMotion ? '下一个字符' : '行内文本';
  }
  return CURSOR_DESCRIPTORS[command.actionId] ?? '文本';
}

/** Build the concise target label shared with the approved Vim demo. */
export function getVimReticleLabel(
  state: VimRestorableState,
  target: VimReticleSemanticTarget | null,
  command: VimHudCommand | null,
): string {
  if (state.phase === 'text') return `光标 · ${cursorDescriptor(command)}`;
  if (state.phase === 'visual') {
    return `VISUAL · ${
      command ? VISUAL_DESCRIPTORS[command.actionId] ?? '范围' : '范围'
    }`;
  }
  if (state.phase === 'visual-block') return 'VISUAL · 块范围';
  return `${state.phase === 'inline' ? 'INLINE' : 'BLOCK'} · ${
    target ? semanticDescriptor(target) : '目标'
  }`;
}
