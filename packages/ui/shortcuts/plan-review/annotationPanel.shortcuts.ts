import { defineShortcutScope } from '../core';
import { createShortcutScopeHook } from '../runtime';

export const annotationPanelShortcuts = defineShortcutScope({
  id: 'annotation-panel',
  title: '批注面板',
  shortcuts: {
    saveEdit: {
      description: '保存批注编辑',
      bindings: ['Mod+Enter'],
      section: '批注',
      hint: '在侧边面板中编辑批注时可用。开启设置 → 通用 →“Enter 保存评论”后，Enter 也会保存。',
      displayOrder: 50,
    },
    cancelEdit: {
      description: '取消批注编辑',
      bindings: ['Escape'],
      section: '批注',
      hint: '在侧边面板中编辑批注时可用。',
      displayOrder: 60,
    },
  },
});

export const useAnnotationPanelShortcuts = createShortcutScopeHook(annotationPanelShortcuts);
