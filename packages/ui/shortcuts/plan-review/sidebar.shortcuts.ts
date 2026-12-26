import { defineShortcutScope } from '../core';
import { createShortcutScopeHook } from '../runtime';

export const annotateSidebarShortcuts = defineShortcutScope({
  id: 'annotate-sidebar',
  title: '批注侧边栏',
  shortcuts: {
    toggleContents: {
      description: '切换目录侧边栏',
      bindings: ['Mod+B'],
      section: '侧边栏',
      displayOrder: 10,
      preventDefault: true,
    },
    toggleFiles: {
      description: '切换文件侧边栏',
      bindings: ['Mod+Shift+B'],
      section: '侧边栏',
      hint: '显示文件标签页时可用。',
      displayOrder: 20,
      preventDefault: true,
    },
  },
});

export const useAnnotateSidebarShortcuts = createShortcutScopeHook(annotateSidebarShortcuts);
