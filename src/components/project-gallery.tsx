"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [active, setActive] = useState<number | null>(null);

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

  return (
    <>
      <p className="mb-4 text-sm text-ink/55">
        Nhấn vào ảnh để xem phóng lớn · {images.length} ảnh
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-mist text-left"
            aria-label={`Xem ảnh ${index + 1}`}
          >
            <Image
              src={src}
              alt={`${title} — ảnh ${index + 1}`}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/20" />
            <span className="absolute bottom-3 right-3 rounded-full bg-foam/90 px-3 py-1 text-xs text-ink opacity-0 transition group-hover:opacity-100">
              ↗ Xem ảnh
            </span>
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
                alt={`${title} — ảnh ${active + 1}`}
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
