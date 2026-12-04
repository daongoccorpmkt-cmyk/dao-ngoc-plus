import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import { insights } from "@/data/site";

export const metadata: Metadata = {
  title: "Góc Đảo Ngọc",
  description:
    "Kiến thức & cảm hứng — góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững.",
};

export default function InsightsPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell pb-12">
          <p className="eyebrow">Góc Đảo Ngọc</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Kiến thức &{" "}
            <em className="font-serif italic text-jade">cảm hứng</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Những góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững
            của công trình.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="shell grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((article) => (
            <Link
              key={article.slug}
              href={`/goc-dao-ngoc/${article.slug}`}
              className="group overflow-hidden rounded-2xl bg-mist/50"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-jade">
                  {article.category}
                </p>
                <h2 className="mt-3 font-display text-xl leading-snug group-hover:text-jade">
                  {article.title}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm text-ink/65">
                  {article.summary}
                </p>
                <span className="mt-4 inline-block text-sm text-jade">
                  Đọc bài →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
