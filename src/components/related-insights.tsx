import Image from "next/image";
import Link from "next/link";
import { insights } from "@/data/site";

export function RelatedInsights({ currentSlug }: { currentSlug: string }) {
  const related = insights.filter((i) => i.slug !== currentSlug).slice(0, 2);
  if (!related.length) return null;

  return (
    <section className="border-t border-ink/10 bg-mist/40 section-space">
      <div className="shell">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Đọc tiếp</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Bài viết liên quan
            </h2>
          </div>
          <Link
            href="/goc-dao-ngoc"
            className="hidden text-sm text-jade underline-offset-4 hover:underline sm:inline"
          >
            Tất cả bài viết ↗
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {related.map((article) => (
            <Link
              key={article.slug}
              href={`/goc-dao-ngoc/${article.slug}`}
              className="group overflow-hidden rounded-[1.5rem] bg-foam"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-jade">
                  {article.category}
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug group-hover:text-jade">
                  {article.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm text-ink/60">
                  {article.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
