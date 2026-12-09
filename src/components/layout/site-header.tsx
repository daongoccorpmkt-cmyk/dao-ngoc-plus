"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import { nav } from "@/data/site";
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

  // Static export uses trailingSlash, so normalize before route checks.
  const path =
    pathname !== "/" && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const onDarkHero =
    (path === "/" ||
      path === "/gioi-thieu" ||
      path === "/du-an" ||
      path === "/dich-vu" ||
      path === "/quy-trinh" ||
      path === "/goc-dao-ngoc" ||
      path === "/lien-he" ||
      /^\/du-an\/[^/]+$/.test(path)) &&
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
        <SiteLogo variant={onHero ? "light" : "default"} />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Điều hướng chính"
        >
          {nav.map((item) => {
            const external = "external" in item && item.external;
            const active =
              !external &&
              (path === item.href || path.startsWith(`${item.href}/`));
            const className = cn(
              "text-sm tracking-wide transition-colors",
              onHero
                ? active
                  ? "text-brass"
                  : "text-foam/80 hover:text-foam"
                : active
                  ? "text-jade"
                  : "text-ink/70 hover:text-jade",
            );

            if (external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.href} href={item.href} className={className}>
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
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          className="shell flex flex-col gap-1 py-4"
          aria-label="Điều hướng di động"
        >
          {nav.map((item) => {
            const external = "external" in item && item.external;
            const className = cn(
              "rounded-md px-3 py-3 text-base",
              !external && path === item.href
                ? "bg-mist text-jade"
                : "text-ink/80",
            );

            if (external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.href} href={item.href} className={className}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
