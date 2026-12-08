"use client";

import { useEffect, useState } from "react";

/** Plain bar at the top of the page; turns into a floating frosted pill once the user scrolls. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // -mb-20 lets the bar overlay the hero so the page gradient shows behind it at the top
    <header className="sticky top-0 z-30 -mb-20 h-20 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex h-14 items-center justify-between rounded-full border px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "max-w-6xl border-line bg-surface/80 shadow-xl shadow-brand-600/10 backdrop-blur-md"
            : "max-w-7xl border-transparent"
        }`}
      >
        {children}
      </div>
    </header>
  );
}
