import { afterEach, describe, expect, test } from 'bun:test';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Settings } from './Settings';

const hasDom = typeof document !== 'undefined';
let host: HTMLDivElement | null = null;
let root: Root | null = null;

async function openDisplayTab(isCompactTouchLayout: boolean): Promise<void> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => {
    root!.render(
      <Settings
        taterMode={false}
        onTaterModeChange={() => {}}
        mode="review"
        externalOpen
        isCompactTouchLayout={isCompactTouchLayout}
      />,
    );
  });

  const displayTab = Array.from(document.querySelectorAll<HTMLButtonElement>('button'))
    .find((button) => button.textContent?.trim() === '审阅');
  if (!displayTab) throw new Error('review display tab did not render');
  await act(async () => displayTab.click());
}

function styleControlButtons(): HTMLButtonElement[] {
  return Array.from(document.querySelectorAll<HTMLButtonElement>('button'))
    .filter((button) => button.textContent?.trim() === '并排' || button.textContent?.trim() === '统一');
}

afterEach(async () => {
  if (root) await act(async () => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  if (hasDom) document.body.replaceChildren();
});

const displaySection = () => document.querySelector('[data-review-settings-section="display"]');

// Settings → Reviews holds everything about reading a review (owner, 2026-11-25),
// so desktop offers Split or Unified and the gear's rows too.
describe.if(hasDom)('review Reviews tab diff display', () => {
  test('desktop offers Split or Unified and the gear rows, with no session note', async () => {
    await openDisplayTab(false);

    expect(styleControlButtons()).toHaveLength(2);
    expect(displaySection()?.textContent).toContain('差异上方的齿轮');
    const wrap = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="switch"]')).find((b) => b.textContent?.includes('长行自动换行'));
    expect(wrap).toBeDefined();
    expect(document.body.textContent).not.toContain('本次会话中显示统一视图差异');
  });

  test('a phone has no gear, so the same options sit in Settings, with the session note and no Split/Unified', async () => {
    await openDisplayTab(true);

    expect(styleControlButtons()).toHaveLength(0);
    expect(document.body.textContent).toContain('本次会话中显示统一视图差异');
    const wrap = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="switch"]')).find((b) => b.textContent?.includes('长行自动换行'));
    expect(wrap).toBeDefined();
  });
});
