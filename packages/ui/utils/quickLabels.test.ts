/**
 * Pure helpers behind Settings → Labels reordering and emoji editing (#1736),
 * plus the Chinese display text for the built-in quick labels.
 *
 * Failures this catches: a non-emoji (letters, several emoji) saved as a
 * label's emoji, and therefore prefixed onto every annotation the label
 * creates; a multi-code-point emoji (ZWJ sequence, flag, keycap, skin tone)
 * refused or cut apart; a move that drops or duplicates a label; the key
 * hint drifting from the digit the pickers apply; a built-in label missing
 * its Chinese display string or a custom/prototype-chain name being
 * translated by accident.
 */
import { describe, expect, test } from 'bun:test';
import {
  DEFAULT_QUICK_LABELS,
  displayQuickLabelAnnotationText,
  displayQuickLabelText,
  emojiFromFieldInput,
  moveQuickLabel,
  parseQuickLabelEmoji,
  quickLabelIndexForDigit,
  quickLabelShortcutDigit,
} from './quickLabels';

describe('parseQuickLabelEmoji', () => {
  test('accepts exactly one emoji grapheme, including multi-code-point ones', () => {
    for (const emoji of ['🧪', '🗺️', '👨‍👩‍👧‍👦', '🇺🇸', '1️⃣', '👍🏽', '©️']) {
      expect(parseQuickLabelEmoji(emoji)).toBe(emoji);
    }
    expect(parseQuickLabelEmoji('  🔍 ')).toBe('🔍');
  });

  test('refuses empty input, text, symbols that are not emoji, and several emoji', () => {
    for (const input of ['', '   ', 'a', 'ab', '→', '🧪🔍', '🧪 🔍', '\u0007']) {
      expect(parseQuickLabelEmoji(input)).toBeNull();
    }
  });
});

describe('emojiFromFieldInput', () => {
  test('takes the new emoji whether it replaced the old one or landed beside it', () => {
    expect(emojiFromFieldInput('🔍', '🧪')).toBe('🔍');
    expect(emojiFromFieldInput('🧪🔍', '🧪')).toBe('🔍');
    expect(emojiFromFieldInput('🔍🧪', '🧪')).toBe('🔍');
  });

  test('is null while the field does not name one emoji', () => {
    expect(emojiFromFieldInput('', '🧪')).toBeNull();
    expect(emojiFromFieldInput('a🧪', '🧪')).toBeNull();
    expect(emojiFromFieldInput('🔍🎯', '🧪')).toBeNull();
  });
});

describe('moveQuickLabel', () => {
  test('moves one entry and keeps every other in order', () => {
    expect(moveQuickLabel(['a', 'b', 'c', 'd'], 2, 0)).toEqual(['c', 'a', 'b', 'd']);
    expect(moveQuickLabel(['a', 'b', 'c', 'd'], 0, 3)).toEqual(['b', 'c', 'd', 'a']);
  });

  test('out-of-range moves return an unchanged copy', () => {
    const list = ['a', 'b'];
    const moved = moveQuickLabel(list, 0, 2);
    expect(moved).toEqual(list);
    expect(moved).not.toBe(list);
    expect(moveQuickLabel(list, -1, 0)).toEqual(list);
  });
});

test('shortcut digits: positions 0..9 map to 1..9, 0 and back; later positions have none', () => {
  for (let index = 0; index < 10; index++) {
    const digit = quickLabelShortcutDigit(index);
    expect(digit).not.toBeNull();
    expect(quickLabelIndexForDigit(Number(digit))).toBe(index);
  }
  expect(quickLabelShortcutDigit(9)).toBe('0');
  expect(quickLabelShortcutDigit(10)).toBeNull();
});

const BUILTIN_DISPLAY: Record<string, string> = {
  'Clarify this': '把这里说清楚',
  'Missing overview': '缺少总览',
  'Verify this': '核实一下',
  'Give me an example': '给我个例子',
  'Match existing patterns': '按现有写法来',
  'Consider alternatives': '考虑其他方案',
  'Ensure no regression': '确保别改坏',
  'Out of scope': '超出范围',
  'Needs tests': '需要测试',
  'Looks good': '看起来不错',
};

describe('displayQuickLabelText', () => {
  test('translates all ten built-in labels', () => {
    for (const label of DEFAULT_QUICK_LABELS) {
      expect(displayQuickLabelText(label.text)).toBe(BUILTIN_DISPLAY[label.text]);
    }
    expect(Object.keys(BUILTIN_DISPLAY)).toHaveLength(10);
  });

  test('leaves custom labels unchanged', () => {
    expect(displayQuickLabelText('Custom label')).toBe('Custom label');
    expect(displayQuickLabelText('Needs tests!')).toBe('Needs tests!');
  });

  test('does not translate prototype-chain names or the empty string', () => {
    expect(displayQuickLabelText('toString')).toBe('toString');
    expect(displayQuickLabelText('constructor')).toBe('constructor');
    expect(displayQuickLabelText('hasOwnProperty')).toBe('hasOwnProperty');
    expect(displayQuickLabelText('')).toBe('');
  });
});

describe('displayQuickLabelAnnotationText', () => {
  test('translates plain stored text', () => {
    expect(displayQuickLabelAnnotationText('Needs tests')).toBe('需要测试');
    expect(displayQuickLabelAnnotationText('Looks good')).toBe('看起来不错');
  });

  test('translates the text after an "<emoji> <text>" prefix and keeps the prefix', () => {
    expect(displayQuickLabelAnnotationText('🧪 Needs tests')).toBe('🧪 需要测试');
    expect(displayQuickLabelAnnotationText('👍 Looks good')).toBe('👍 看起来不错');
  });

  test('leaves custom labels unchanged', () => {
    expect(displayQuickLabelAnnotationText('My custom label')).toBe('My custom label');
    expect(displayQuickLabelAnnotationText('🧪 My custom label')).toBe('🧪 My custom label');
  });

  test('does not resolve prototype-chain names or the empty string', () => {
    expect(displayQuickLabelAnnotationText('toString')).toBe('toString');
    expect(displayQuickLabelAnnotationText('constructor')).toBe('constructor');
    expect(displayQuickLabelAnnotationText('🧪 toString')).toBe('🧪 toString');
    expect(displayQuickLabelAnnotationText('')).toBe('');
  });
});
