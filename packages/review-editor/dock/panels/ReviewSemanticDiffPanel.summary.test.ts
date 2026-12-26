import { expect, test } from 'bun:test';
import type { SemanticDiffChange, SemanticDiffOkResponse, SemanticDiffSummary } from '@plannotator/shared/semantic-diff-types';
import { formatSummary } from './ReviewSemanticDiffPanel';

const change = (changeType: string): SemanticDiffChange => ({
  entityId: null,
  changeType,
  entityType: '',
  entityName: 'x',
  oldEntityName: null,
  filePath: 'a.ts',
  oldFilePath: null,
  startLine: 1,
  endLine: 1,
  oldStartLine: 1,
  oldEndLine: 1,
  structuralChange: true,
});

const response = (summary: Partial<SemanticDiffSummary>, changes: SemanticDiffChange[] = []): SemanticDiffOkResponse => ({
  status: 'ok',
  summary: { fileCount: 0, added: 0, modified: 0, deleted: 0, moved: 0, renamed: 0, reordered: 0, binary: 0, orphan: 0, total: 0, ...summary },
  changes,
  binaryChanges: [],
});

test('the summary always counts added, modified and deleted, and names the other kinds only when there are some', () => {
  expect(formatSummary(response({ fileCount: 2, added: 1, modified: 3 }))).toBe('摘要：新增 1，修改 3，删除 0，共 2 个文件');
  expect(formatSummary(response({ fileCount: 4, deleted: 1, renamed: 2, moved: 1, binary: 1, orphan: 3 }, [change('reformatted'), change('moved & edited')]))).toBe(
    '摘要：新增 0，修改 0，删除 1，重命名 2，移动 1，移动并编辑 1，重新格式化 1，二进制 1，孤立项 3，共 4 个文件',
  );
});
