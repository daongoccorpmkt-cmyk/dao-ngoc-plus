import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
import { getInsight, insights } from "@/data/site";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return { title: "Góc Đảo Ngọc" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  return (
    <>
      <article className="pt-28 md:pt-36">
        <div className="shell max-w-3xl pb-8">
          <Link
            href="/goc-dao-ngoc"
            className="text-sm text-ink/55 transition hover:text-jade"
          >
            ← Góc Đảo Ngọc
          </Link>
          <p className="eyebrow mt-8">{article.category}</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-6 text-lg text-ink/70">{article.summary}</p>
        </div>

        <div className="shell">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>

        <div className="shell max-w-3xl space-y-5 py-14 text-ink/75 leading-relaxed">
          {article.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </article>

      <ContactCta />
    </>
  );
}
