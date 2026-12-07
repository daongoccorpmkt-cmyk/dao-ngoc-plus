"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onDarkHero =
    (pathname === "/" ||
      pathname === "/gioi-thieu" ||
      /^\/du-an\/[^/]+$/.test(pathname)) &&
    !scrolled &&
    !open;
  const onHero = onDarkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "bg-foam/95 backdrop-blur-md border-b border-ink/10 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="shell flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jade text-xs font-semibold tracking-[0.18em] text-foam transition-transform duration-500 group-hover:rotate-6">
            {site.mark}
          </span>
          <span className="flex flex-col leading-tight">
            <strong
              className={cn(
                "font-display text-base font-semibold tracking-tight md:text-lg",
                onHero ? "text-foam" : "text-ink"
              )}
            >
              {site.name}
            </strong>
            <small
              className={cn(
                "text-[10px] uppercase tracking-[0.22em]",
                onHero ? "text-foam/70" : "text-ink/55"
              )}
            >
              {site.tagline}
            </small>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Điều hướng chính"
        >
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm tracking-wide transition-colors",
                  onHero
                    ? active
                      ? "text-brass"
                      : "text-foam/80 hover:text-foam"
                    : active
                      ? "text-jade"
                      : "text-ink/70 hover:text-jade"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/lien-he"
            className={cn(
              "rounded-full px-4 py-2 text-sm transition-colors",
              onHero
                ? "bg-foam text-ink hover:bg-mist"
                : "bg-jade text-foam hover:bg-jade-deep"
            )}
          >
            Bắt đầu dự án ↗
          </Link>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden",
            onHero
              ? "border-foam/35 text-foam"
              : "border-ink/15 text-ink"
          )}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-ink/10 bg-foam transition-[max-height,opacity] duration-400 lg:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          className="shell flex flex-col gap-1 py-4"
          aria-label="Điều hướng di động"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-3 text-base",
                pathname === item.href ? "bg-mist text-jade" : "text-ink/80"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
