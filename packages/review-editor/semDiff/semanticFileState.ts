import type { ReviewSummary } from '@plannotator/sem-jiff/summary';

export type SemanticFileState =
  | { status: 'working' }
  | { status: 'semantic'; summary: ReviewSummary }
  | { status: 'off'; summary: ReviewSummary };

const KINDS: Array<[keyof ReviewSummary['counts'], string]> = [
  ['moved', '移动'],
  ['movedWithEdit', '移动并编辑'],
  ['renamed', '重命名'],
  ['reformatted', '重新格式化'],
  ['extractedFunction', '提取'],
  ['inlinedFunction', '内联'],
  ['reordered', '重排'],
];

export function semanticNoteParts(summary: ReviewSummary): string[] {
  return KINDS.filter(([kind]) => (summary.counts[kind] ?? 0) > 0).map(([kind, word]) => `${summary.counts[kind]} 项${word}`);
}

export function semanticNoteCount(summary: ReviewSummary): number {
  return KINDS.reduce((sum, [kind]) => sum + (summary.counts[kind] ?? 0), 0);
}
