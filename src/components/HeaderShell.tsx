"use client";

import { useState } from "react";

/** Floating frosted pill navbar. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  // After a menu link is clicked, keep dropdowns shut until the pointer leaves the bar
  // (otherwise hover / keyboard focus on the clicked link holds them open).
  const [menuClosed, setMenuClosed] = useState(false);

  function onClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!(e.target as HTMLElement).closest("a")) return;
    (document.activeElement as HTMLElement | null)?.blur();
    e.currentTarget.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
    setMenuClosed(true);
  }

  return (
    // -mb-20 lets the bar overlay the hero so the page gradient shows behind it at the top
    <header className="sticky top-0 z-30 -mb-20 h-20 px-3 pt-3 sm:px-4">
      <div
        onClick={onClick}
        onMouseLeave={() => setMenuClosed(false)}
        data-menu-closed={menuClosed || undefined}
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border-[3px] border-brand-600 bg-surface/90 px-4 shadow-xl shadow-brand-500/25 backdrop-blur-md sm:px-6"
      >
        {children}
      </div>
    </header>
  );
}
