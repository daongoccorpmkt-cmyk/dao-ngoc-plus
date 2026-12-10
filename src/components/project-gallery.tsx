"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function ProjectGallery({
  title,
  images,
  alts,
}: {
  title: string;
  images: string[];
  alts?: string[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const altAt = (index: number) =>
    alts?.[index]?.trim() || `${title} — ảnh ${index + 1}`;

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActive((i) =>
          i === null ? i : (i - 1 + images.length) % images.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, images.length]);

  const [hero, ...rest] = images;

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Thư viện ảnh</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl">
            Không gian chi tiết
          </h2>
        </div>
        <p className="text-sm text-ink/55">
          Nhấn vào ảnh để xem phóng lớn · {images.length} ảnh
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:gap-4">
        <button
          type="button"
          onClick={() => setActive(0)}
          className="group relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-mist text-left md:col-span-8 md:aspect-auto md:min-h-[420px]"
          aria-label="Xem ảnh 1"
        >
          <Image
            src={hero}
            alt={altAt(0)}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 66vw"
          />
          <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
          <span className="absolute bottom-4 left-4 rounded-full bg-foam/95 px-3 py-1.5 text-xs font-medium text-ink opacity-0 transition group-hover:opacity-100">
            ↗ Phóng lớn
          </span>
        </button>

        <div className="grid gap-3 sm:grid-cols-2 md:col-span-4 md:grid-cols-1 md:gap-4">
          {rest.slice(0, 2).map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index + 1)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-mist text-left md:aspect-auto md:min-h-[200px]"
              aria-label={`Xem ảnh ${index + 2}`}
            >
              <Image
                src={src}
                alt={altAt(index + 1)}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:768px) 50vw, 33vw"
              />
              <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
            </button>
          ))}
        </div>

        {rest.slice(2).map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index + 3)}
            className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-mist text-left md:col-span-4"
            aria-label={`Xem ảnh ${index + 4}`}
          >
            <Image
              src={src}
              alt={altAt(index + 3)}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
            {index === rest.slice(2).length - 1 && images.length > 6 && (
              <span className="absolute inset-0 flex items-center justify-center bg-ink/45 text-sm font-medium text-foam opacity-0 transition group-hover:opacity-100">
                +{images.length - 6} ảnh
              </span>
            )}
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 p-4 text-foam md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Thư viện ảnh ${title}`}
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl">{title}</h2>
              <p className="text-sm text-foam/60">
                {active + 1} / {images.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="rounded-full border border-foam/20 p-2 hover:bg-foam/10"
              aria-label="Đóng thư viện ảnh"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center gap-3">
            <button
              type="button"
              className="absolute left-0 z-10 rounded-full border border-foam/20 p-2 hover:bg-foam/10 md:static"
              onClick={() =>
                setActive((i) =>
                  i === null ? i : (i - 1 + images.length) % images.length
                )
              }
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="relative h-full max-h-[70vh] w-full max-w-5xl">
              <Image
                src={images[active]}
                alt={altAt(active)}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </div>
            <button
              type="button"
              className="absolute right-0 z-10 rounded-full border border-foam/20 p-2 hover:bg-foam/10 md:static"
              onClick={() =>
                setActive((i) => (i === null ? i : (i + 1) % images.length))
              }
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
