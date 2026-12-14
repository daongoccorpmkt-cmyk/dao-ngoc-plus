"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { insights } from "@/data/site";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 4500;
const TRANSITION_MS = 900;

type Insight = (typeof insights)[number];

export function InsightSlider({ articles = insights }: { articles?: Insight[] }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [step, setStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const measure = () => {
      const card = firstCardRef.current;
      const track = trackRef.current;
      if (!card || !track) return;
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [articles.length]);

  useEffect(() => {
    if (paused || reducedMotion || articles.length <= 1) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => current + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, articles.length]);

  useEffect(() => {
    if (index < articles.length) return;
    const timeout = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);
    return () => window.clearTimeout(timeout);
  }, [index, articles.length]);

  useEffect(() => {
    if (animate || index !== 0) return;
    const id = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(id);
  }, [animate, index]);

  const activeDot = index % articles.length;
  const loop = [...articles, ...articles];

  const go = (next: number) => {
    setAnimate(true);
    setIndex(((next % articles.length) + articles.length) % articles.length);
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
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-5"
          style={{
            transform:
              step > 0
                ? `translate3d(-${index * step}px, 0, 0)`
                : "translate3d(0, 0, 0)",
            transition:
              reducedMotion || !animate
                ? "none"
                : `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            willChange: "transform",
          }}
        >
          {loop.map((article, i) => (
            <Link
              key={`${article.slug}-${i}`}
              ref={i === 0 ? firstCardRef : undefined}
              href={`/goc-dao-ngoc/${article.slug}`}
              className="group grid w-[min(88vw,340px)] shrink-0 gap-0 overflow-hidden rounded-[1.5rem] bg-mist/70 sm:w-[min(70vw,380px)] sm:grid-cols-[150px_1fr] md:w-[420px]"
              tabIndex={i >= articles.length ? -1 : 0}
              aria-hidden={i >= articles.length}
            >
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[180px]">
                <Image
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="180px"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:pr-6">
                <p className="text-xs uppercase tracking-[0.18em] text-jade">
                  {article.category}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug transition group-hover:text-jade">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-ink/55">
                  {article.summary}
                </p>
                <span className="mt-3 text-sm text-jade">Đọc bài →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-label="Chỉ số bài viết">
          {articles.map((article, i) => (
            <button
              key={article.slug}
              type="button"
              aria-label={`Tới bài ${article.title}`}
              aria-current={i === activeDot}
              onClick={() => go(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === activeDot
                  ? "w-8 bg-jade"
                  : "w-1.5 bg-ink/20 hover:bg-ink/40",
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <p className="hidden text-xs uppercase tracking-[0.16em] text-ink/40 sm:block">
            {String(activeDot + 1).padStart(2, "0")} /{" "}
            {String(articles.length).padStart(2, "0")}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Bài trước"
              onClick={() => go(activeDot - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-foam text-ink transition hover:border-jade hover:text-jade"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Bài tiếp"
              onClick={() => go(activeDot + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-foam text-ink transition hover:border-jade hover:text-jade"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
