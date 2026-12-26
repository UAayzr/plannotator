import { defineShortcutScope } from '../core';

export const commentPopoverShortcuts = defineShortcutScope({
  id: 'comment-popover',
  title: '评论编辑器',
  shortcuts: {
    submit: {
      description: '提交评论',
      bindings: ['Mod+Enter'],
      hint: '开启设置 → 通用 →“Enter 保存评论”后，Enter 也会保存，Shift+Enter 会添加新行。',
      section: '批注',
      displayOrder: 30,
    },
    cancel: {
      description: '关闭评论',
      bindings: ['Escape'],
      section: '批注',
      hint: '评论编辑器打开时可用。',
      displayOrder: 40,
    },
    skillMenuOpen: {
      description: '引用 Agent 技能（打开技能菜单）',
      bindings: ['/', '$'],
      section: '批注',
      hint: '在评论编辑器中，在单词开头输入 / 或 $ 可打开技能菜单；继续输入可筛选。默认不预选任何项：在你用方向键选择一行（或单击一行）之前，Enter 仍会换行；选中后按 Enter 或 Tab 插入。Escape 关闭菜单。',
      displayOrder: 50,
    },
  },
});
