import { defineShortcutScope } from '../core';
import { createShortcutScopeHook } from '../runtime';

/**
 * Moving around the repository in code review (approved design record
 * "review-explorer", step 3). VS Code's own default keys per system, so a
 * reviewer's hands already know them. None of them takes a key code review
 * used before; ⌘P / Ctrl+P is the browser's Print, replaced here in code
 * review only.
 */
export const reviewExplorerShortcuts = defineShortcutScope({
  id: 'review-explorer',
  title: '转到',
  shortcuts: {
    goToFile: {
      description: '转到文件',
      bindings: ['Mod+P'],
      section: '转到',
      hint: '在该差异所读取的修订版本上，对仓库中的每个文件进行模糊搜索。更改过的文件会被标记，并在并列时优先；未输入任何内容时，列出你最近打开过的文件。',
      preventDefault: true,
      displayOrder: 10,
    },
    goToDefinition: {
      description: '转到定义',
      bindings: ['F12', 'Mod+F12'],
      section: '转到',
      hint: '指针下的符号（或你上次点击的符号）。只有一个明确定义时，会在对应行打开该文件；有多个时则打开引用面板。Mod+F12 适用于将 F12 留给开发者工具的浏览器。需要本地检出。',
      preventDefault: true,
      displayOrder: 20,
    },
    goToReferences: {
      description: '转到引用',
      bindings: ['Shift+F12'],
      section: '转到',
      hint: '为指针下的符号打开引用面板。点击结果会在对应行打开其文件。',
      preventDefault: true,
      displayOrder: 30,
    },
    navigateBack: {
      description: '返回',
      bindings: ['Ctrl+-'],
      platformBindings: {
        mac: ['Ctrl+-'],
        windows: ['Alt+ArrowLeft'],
        linux: ['Ctrl+Alt+-'],
      },
      section: '转到',
      hint: '返回上一次跳转（转到文件、转到定义、引用）开始的位置。始终停留在本次审阅内。',
      preventDefault: true,
      displayOrder: 40,
    },
    navigateForward: {
      description: '前进',
      bindings: ['Ctrl+Shift+-'],
      platformBindings: {
        mac: ['Ctrl+Shift+-'],
        windows: ['Alt+ArrowRight'],
        linux: ['Ctrl+Shift+-'],
      },
      section: '转到',
      displayOrder: 50,
      preventDefault: true,
    },
    nextChange: {
      description: '下一个更改',
      bindings: ['Alt+F5'],
      section: '转到',
      hint: '当前打开文件中下一段更改的行；超过最后一段后，转到下一个有更改的文件。',
      preventDefault: true,
      displayOrder: 60,
    },
    previousChange: {
      description: '上一个更改',
      bindings: ['Shift+Alt+F5'],
      section: '转到',
      preventDefault: true,
      displayOrder: 70,
    },
  },
});

export const useReviewExplorerShortcuts = createShortcutScopeHook(reviewExplorerShortcuts);
