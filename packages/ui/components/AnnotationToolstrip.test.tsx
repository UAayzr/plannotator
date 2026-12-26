import { afterEach, describe, expect, test } from 'bun:test';
import React, { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { EditorMode, InputMethod } from '../types';
import { AnnotationToolstrip } from './AnnotationToolstrip';

const hasDom = typeof document !== 'undefined';
const remainingLabels = ['选择', '定位', '批注', '评论', '删改'] as const;

let host: HTMLElement | null = null;
let root: Root | null = null;

afterEach(async () => {
  if (root) await act(async () => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  if (hasDom) document.body.replaceChildren();
});

function buttonFor(label: string): HTMLButtonElement | null {
  return Array.from(host?.querySelectorAll<HTMLButtonElement>('button') ?? []).find((button) =>
    button.querySelector<HTMLSpanElement>('span:not([aria-hidden])')?.textContent === label,
  ) ?? null;
}

function ControlledToolstrip({ hideQuickLabel = false }: { hideQuickLabel?: boolean }) {
  const [inputMethod, setInputMethod] = useState<InputMethod>('drag');
  const [mode, setMode] = useState<EditorMode>('selection');

  return (
    <AnnotationToolstrip
      inputMethod={inputMethod}
      onInputMethodChange={setInputMethod}
      mode={mode}
      onModeChange={setMode}
      hideQuickLabel={hideQuickLabel}
    />
  );
}

async function mount(hideQuickLabel?: boolean): Promise<void> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);

  await act(async () => {
    root?.render(<ControlledToolstrip hideQuickLabel={hideQuickLabel} />);
  });
}

async function press(label: string): Promise<void> {
  const button = buttonFor(label);
  if (!button) throw new Error(`Expected ${label} button to render`);
  await act(async () => button.click());
  expect(buttonFor(label)?.getAttribute('aria-pressed')).toBe('true');
}

describe.if(hasDom)('AnnotationToolstrip Quick Label seam', () => {
  test('includes Label by default', async () => {
    await mount();

    expect(buttonFor('快捷标签')).not.toBeNull();
    for (const label of remainingLabels) expect(buttonFor(label)).not.toBeNull();
  });

  test('omits only Label while every remaining control stays operative', async () => {
    await mount(true);

    expect(buttonFor('快捷标签')).toBeNull();
    for (const label of remainingLabels) expect(buttonFor(label)).not.toBeNull();

    await press('定位');
    expect(buttonFor('选择')?.getAttribute('aria-pressed')).toBe('false');
    await press('选择');
    expect(buttonFor('定位')?.getAttribute('aria-pressed')).toBe('false');

    await press('评论');
    expect(buttonFor('批注')?.getAttribute('aria-pressed')).toBe('false');
    await press('删改');
    expect(buttonFor('评论')?.getAttribute('aria-pressed')).toBe('false');
    await press('批注');
    expect(buttonFor('删改')?.getAttribute('aria-pressed')).toBe('false');
  });
});
