"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 5500;
const FADE_MS = 700;

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || total <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, total]);

  const go = (next: number) => {
    setIndex((next + total) % total);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-mist/90 via-foam to-mist/60 px-6 py-10 md:px-12 md:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-10 top-8 font-display text-[9rem] leading-none text-jade/10 md:text-[12rem]"
        >
          “
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(184,149,106,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="relative min-h-[220px] md:min-h-[200px]">
            {testimonials.map((item, i) => (
              <blockquote
                key={item.name}
                aria-hidden={i !== index}
                className={cn(
                  "absolute inset-0 flex flex-col justify-center transition-all ease-out",
                  i === index
                    ? "translate-x-0 opacity-100"
                    : i < index
                      ? "-translate-x-8 opacity-0"
                      : "translate-x-8 opacity-0",
                )}
                style={{ transitionDuration: `${FADE_MS}ms` }}
              >
                <p className="font-display text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">
                  {item.quote}
                </p>
                <footer className="mt-8 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-jade text-sm font-semibold text-foam">
                    {item.name
                      .split(" ")
                      .slice(-1)[0]
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                  <div>
                    <p className="font-display text-lg text-ink">{item.name}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-ink/45">
                      {item.role}
                    </p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Xem nhận xét của ${item.name}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === index
                      ? "w-8 bg-jade"
                      : "w-1.5 bg-ink/20 hover:bg-ink/40",
                  )}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Nhận xét trước"
                onClick={() => go(index - 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-foam/80 text-ink transition hover:border-jade hover:text-jade"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Nhận xét tiếp"
                onClick={() => go(index + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-foam/80 text-ink transition hover:border-jade hover:text-jade"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
