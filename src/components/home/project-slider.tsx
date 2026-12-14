"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 3000;
const TRANSITION_MS = 1200;

export function ProjectSlider({ projects }: { projects: Project[] }) {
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
  }, [projects.length]);

  useEffect(() => {
    if (paused || reducedMotion || projects.length <= 1) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => current + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, projects.length]);

  useEffect(() => {
    if (index < projects.length) return;
    const timeout = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);
    return () => window.clearTimeout(timeout);
  }, [index, projects.length]);

  useEffect(() => {
    if (animate || index !== 0) return;
    const id = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(id);
  }, [animate, index]);

  const activeDot = index % projects.length;
  const loop = [...projects, ...projects];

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
          className="flex gap-5 px-5 md:gap-6 md:px-8"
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
          {loop.map((project, i) => (
            <Link
              key={`${project.slug}-${i}`}
              ref={i === 0 ? firstCardRef : undefined}
              href={`/du-an/${project.slug}`}
              className="group relative aspect-[4/5] w-[min(78vw,420px)] shrink-0 overflow-hidden rounded-[1.75rem]"
              tabIndex={i >= projects.length ? -1 : 0}
              aria-hidden={i >= projects.length}
            >
              <Image
                src={project.cover}
                alt={project.imageAlts?.[0] ?? project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-foam">
                <p className="text-xs uppercase tracking-[0.18em] text-foam/65">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-2xl">{project.title}</h3>
                <p className="mt-1 text-sm text-foam/70">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="shell mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-label="Chỉ số slide dự án">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              aria-label={`Tới dự án ${project.title}`}
              aria-current={i === activeDot}
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === activeDot
                  ? "w-8 bg-jade"
                  : "w-1.5 bg-ink/20 hover:bg-ink/40"
              )}
            />
          ))}
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-ink/40">
          {String(activeDot + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
