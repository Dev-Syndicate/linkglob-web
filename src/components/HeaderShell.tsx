"use client";

import { useEffect, useState } from "react";

/** Plain bar at the top of the page; turns into a floating frosted pill once scrolled. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  // After a menu link is clicked, keep dropdowns shut until the pointer leaves the bar
  // (otherwise hover / keyboard focus on the clicked link holds them open).
  const [menuClosed, setMenuClosed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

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
        data-top={!scrolled || undefined}
        className={`relative mx-auto flex h-16 max-w-[90rem] items-center justify-between px-4 transition-[background-color,box-shadow,border-radius] duration-300 sm:px-6 ${
          scrolled ? "rounded-[32px] bg-surface/90 shadow-xl shadow-brand-500/25 backdrop-blur-md" : "rounded-none bg-transparent shadow-none"
        }`}
      >
        {children}
      </div>
    </header>
  );
}
