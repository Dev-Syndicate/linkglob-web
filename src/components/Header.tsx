"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { services, solutions } from "@/lib/site";
import { HeaderShell } from "./HeaderShell";
import { Icon, type IconName } from "./icons";

// Current page = one filled brand tab rising out of the bar's bottom edge, which slides to the
// new link on navigation. The before/after squares are inverted corners (radial-gradient
// cut-outs) that flare it into the border; they overlap the tab by 1px so no hairline seam shows.
const tab =
  "pointer-events-none absolute top-2 bottom-0 left-0 rounded-t-2xl bg-linear-to-b from-brand-500 to-brand-600 opacity-0 " +
  "transition-[translate,width,opacity] duration-300 ease-out motion-reduce:transition-none " +
  "before:absolute before:bottom-0 before:-left-[15px] before:size-4 before:bg-[radial-gradient(circle_at_0_0,transparent_15.5px,var(--color-brand-600)_16px)] " +
  "after:absolute after:bottom-0 after:-right-[15px] after:size-4 after:bg-[radial-gradient(circle_at_100%_0,transparent_15.5px,var(--color-brand-600)_16px)]";
// Active label turns white and drops 4px to sit centred in the tab (which starts 8px below the top).
const pill = (active: boolean) =>
  `relative flex items-center gap-1 px-5 transition-[color,translate] duration-300 ${active ? "translate-y-1 text-on-brand" : "hover:text-brand-600"}`;

type MenuItem = { href: string; label: string; icon: IconName; desc: string };

function Dropdown({ label, items, active, path }: { label: string; items: readonly MenuItem[]; active: boolean; path: string }) {
  return (
    <div className="group relative flex">
      <button type="button" data-active={active || undefined} className={pill(active)} aria-haspopup="true">
        {label}
        <span aria-hidden className="text-xs transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180">▾</span>
      </button>
      {/* pt-4 is an invisible hover bridge across the gap, so the menu stays open while the pointer moves down */}
      <div className="invisible absolute left-1/2 top-full z-20 w-80 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 in-data-menu-closed:invisible! in-data-menu-closed:opacity-0!">
        <div className="card space-y-1 p-2 shadow-2xl shadow-brand-700/15" data-no-reveal>
          {items.map((i) => {
            const current = path === i.href;
            return (
              <Link
                key={i.href}
                href={i.href}
                aria-current={current ? "page" : undefined}
                className={`group/item flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-brand-50 ${current ? "bg-brand-50" : ""}`}
              >
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors group-hover/item:bg-brand-600 group-hover/item:text-on-brand ${current ? "bg-brand-600 text-on-brand" : "bg-brand-100 text-brand-600"}`}>
                  <Icon name={i.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{i.label}</span>
                  <span className="mt-0.5 block text-xs font-normal text-muted">{i.desc}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const tabRef = useRef<HTMLSpanElement>(null);

  // Move the tab under the active item. Styles are set on the ref (not via state) so this runs
  // after hydration without re-rendering; the first placement skips the slide.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const t = tabRef.current;
    if (!nav || !t) return;
    const place = () => {
      if (!nav.offsetWidth) return; // desktop nav hidden (mobile layout)
      const el = nav.querySelector<HTMLElement>("[data-active]");
      if (!el) {
        t.style.opacity = "0";
        return;
      }
      const first = t.style.opacity !== "1";
      if (first) t.style.transition = "none";
      t.style.translate = `${el.getBoundingClientRect().left - nav.getBoundingClientRect().left}px 0`;
      t.style.width = `${el.offsetWidth}px`;
      t.style.opacity = "1";
      if (first) {
        void t.offsetWidth; // flush the jump before re-enabling the transition
        t.style.transition = "";
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [path]);

  const mobileLink = (href: string) => `block rounded px-2 py-2 hover:bg-brand-50 ${path === href ? "bg-brand-50 text-brand-700" : ""}`;

  return (
    <HeaderShell>
        <Link href="/">
          <Image src="/logo.png" alt="Linkglob" width={303} height={128} loading="eager" className="h-11 w-auto" />
        </Link>

        {/* absolutely centered so the links sit in the true middle regardless of logo/button widths */}
        {/* -bottom-[2px]: the active tab reaches into the 3px bottom border (same blue), never past it, at any zoom */}
        <nav ref={navRef} className="absolute top-0 -bottom-[2px] left-1/2 hidden -translate-x-1/2 items-stretch gap-2 text-sm font-medium text-body lg:flex">
          <span ref={tabRef} aria-hidden className={tab} />
          <Link href="/" data-active={path === "/" || undefined} aria-current={path === "/" ? "page" : undefined} className={pill(path === "/")}>Home</Link>
          <Link href="/about" data-active={path === "/about" || undefined} aria-current={path === "/about" ? "page" : undefined} className={pill(path === "/about")}>About Us</Link>
          <Dropdown label="Services" items={services} active={path.startsWith("/services")} path={path} />
          <Dropdown label="Solutions" items={solutions} active={path.startsWith("/solutions")} path={path} />
        </nav>

        <Link href="/contact" className="hidden rounded-full bg-brand-600 px-6 py-2.5 text-sm font-medium text-on-brand shadow-md shadow-brand-600/25 hover:bg-brand-700 lg:block">
          Contact Us
        </Link>

        {/* Mobile menu: native <details>, no JS needed */}
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-line-strong bg-surface px-4 py-1.5 text-sm">Menu</summary>
          <div className="absolute right-0 mt-2 tile w-64 p-3 text-sm">
            {[{ href: "/", label: "Home" }, { href: "/about", label: "About Us" }].map((i) => (
              <Link key={i.href} href={i.href} className={mobileLink(i.href)}>{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-muted">Services</p>
            {services.map((i) => (
              <Link key={i.href} href={i.href} className={mobileLink(i.href)}>{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-muted">Solutions</p>
            {solutions.map((i) => (
              <Link key={i.href} href={i.href} className={mobileLink(i.href)}>{i.label}</Link>
            ))}
            <Link href="/contact" className="mt-2 block rounded bg-brand-600 px-2 py-2 text-center text-on-brand">Contact Us</Link>
          </div>
        </details>
    </HeaderShell>
  );
}
