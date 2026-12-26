import { createPortal } from 'react-dom';

export function LiveEndedBar({ threadUrl }: { threadUrl: string }) {
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div role="status" data-live-ended className="fixed bottom-3 left-1/2 z-[1100] flex -translate-x-1/2 items-center gap-3 rounded border border-border bg-popover px-3 py-1.5 text-[13px] text-foreground">
      <span>本次审阅已结束。其评论串位于 Inbox 中。</span>
      <a href={threadUrl} className="rounded px-1.5 py-0.5 text-[12px] font-medium text-primary hover:bg-muted">
        再次打开
      </a>
    </div>,
    document.body,
  );
}
