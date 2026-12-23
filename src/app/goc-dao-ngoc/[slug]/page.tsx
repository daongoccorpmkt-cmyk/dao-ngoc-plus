import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ArticleContactBlock } from "@/components/article-contact-block";
import { RelatedInsights } from "@/components/related-insights";
import { getInsight, insights, site } from "@/data/site";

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
  const title = article.seoTitle ?? article.title;
  const description = article.seoDescription ?? article.summary;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: article.image, alt: article.imageAlt ?? article.title }],
      type: "article",
      locale: "vi_VN",
    },
    alternates: {
      canonical: `/goc-dao-ngoc/${article.slug}/`,
    },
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

  const pageUrl = `https://daongocplus.vn/goc-dao-ngoc/${article.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          image: `https://daongocplus.vn${article.image}`,
          inLanguage: "vi-VN",
          mainEntityOfPage: pageUrl,
          author: { "@type": "Organization", name: site.name },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: "https://daongocplus.vn/",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Trang chủ",
              item: "https://daongocplus.vn/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Góc Đảo Ngọc",
              item: "https://daongocplus.vn/goc-dao-ngoc/",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: article.title,
              item: pageUrl,
            },
          ],
        }}
      />
      <article>
        {/* Hero: ảnh bài làm nền mờ + overlay tối — menu chữ sáng đọc được trên mọi bài */}
        <section className="relative min-h-[72svh] overflow-hidden pt-24 md:min-h-[78svh] md:pt-28">
          <div className="absolute inset-0" aria-hidden>
            <Image
              src={article.image}
              alt=""
              fill
              priority
              className="scale-110 object-cover blur-xl"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/65 to-ink/85" />
          </div>

          <div className="shell relative flex min-h-[calc(72svh-6rem)] flex-col justify-end pb-10 pt-16 text-foam md:min-h-[calc(78svh-7rem)] md:pb-14">
            <Link
              href="/goc-dao-ngoc"
              className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-foam/25 bg-ink/25 px-4 py-2 text-sm text-foam/85 backdrop-blur-sm transition hover:bg-ink/40"
            >
              ← Góc Đảo Ngọc
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-foam/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-foam/90 backdrop-blur-sm">
                {article.category}
              </span>
              <span className="text-sm text-foam/60">{site.name}</span>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foam/75 md:text-xl">
              {article.summary}
            </p>
          </div>

          <div className="shell relative -mb-12 md:-mb-16">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] border border-foam/10 shadow-2xl md:aspect-[21/9]">
              <Image
                src={article.image}
                alt={article.imageAlt ?? article.title}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="section-space pt-20 md:pt-28">
          <div className="shell">
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
              <aside className="hidden lg:block">
                <div className="sticky top-28 rounded-[1.25rem] border border-ink/10 bg-mist/40 p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-ink/45">
                    Chuyên mục
                  </p>
                  <p className="mt-2 font-medium text-jade">{article.category}</p>
                  <div className="my-5 h-px bg-ink/10" />
                  <p className="text-xs uppercase tracking-[0.16em] text-ink/45">
                    Liên hệ tư vấn
                  </p>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="mt-2 block text-sm font-medium hover:text-jade"
                  >
                    {site.phone}
                  </a>
                  <Link
                    href="/lien-he"
                    className="mt-5 inline-flex text-sm text-jade underline-offset-4 hover:underline"
                  >
                    Gửi yêu cầu ↗
                  </Link>
                </div>
              </aside>

              <div className="space-y-6 text-[1.08rem] leading-[1.9] text-ink/75">
                {article.body.map((paragraph, index) => {
                  const isNumbered = /^\d+\.\s/.test(paragraph);
                  const isHeadingSplit = isNumbered && paragraph.includes(" — ");
                  const inline = article.inlineImages?.filter(
                    (img) => img.after === index
                  );
                  const block = isHeadingSplit ? (
                    <div
                      key={paragraph.slice(0, 48)}
                      className="rounded-2xl bg-mist/50 px-5 py-4 text-ink/80"
                    >
                      <h2 className="font-display text-xl text-ink md:text-2xl">
                        {paragraph.split(" — ")[0]}
                      </h2>
                      <p className="mt-3">
                        {paragraph.split(" — ").slice(1).join(" — ")}
                      </p>
                    </div>
                  ) : isNumbered ? (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="rounded-2xl bg-mist/50 px-5 py-4 text-ink/80"
                    >
                      {paragraph}
                    </p>
                  ) : (
                    <p
                      key={paragraph.slice(0, 48)}
                      className={
                        index === 0
                          ? "font-display text-xl leading-relaxed text-ink md:text-2xl"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  );

                  if (!inline?.length) return block;

                  return (
                    <div key={paragraph.slice(0, 48)} className="space-y-6">
                      {block}
                      {inline.map((img) => (
                        <figure
                          key={img.src}
                          className="overflow-hidden rounded-[1.25rem]"
                        >
                          <div className="relative aspect-[16/9]">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              className="object-cover"
                              sizes="(max-width:1024px) 100vw, 720px"
                            />
                          </div>
                          <figcaption className="mt-2 text-sm text-ink/45">
                            {img.alt}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  );
                })}

                <ArticleContactBlock />

                <nav
                  aria-label="Liên kết liên quan"
                  className="rounded-[1.25rem] border border-ink/10 px-5 py-4 text-base"
                >
                  <p className="font-medium text-ink">Xem thêm tại Đảo Ngọc Plus</p>
                  <ul className="mt-3 space-y-2">
                    <li>
                      <Link href="/dich-vu/" className="text-jade underline-offset-4 hover:underline">
                        Dịch vụ thiết kế kiến trúc, nội thất và thi công tại Đà Nẵng
                      </Link>
                    </li>
                    <li>
                      <Link href="/du-an/" className="text-jade underline-offset-4 hover:underline">
                        Dự án đã thực hiện tại Đà Nẵng
                      </Link>
                    </li>
                    <li>
                      <Link href="/lien-he/" className="text-jade underline-offset-4 hover:underline">
                        Liên hệ tư vấn công trình
                      </Link>
                    </li>
                  </ul>
                </nav>

                <div className="mt-12 flex flex-wrap items-center gap-4 rounded-[1.5rem] bg-jade-deep px-6 py-6 text-foam">
                  <div className="flex-1">
                    <p className="font-display text-xl">
                      Cần tư vấn cho công trình của bạn?
                    </p>
                    <p className="mt-1 text-sm text-foam/70">
                      Đội ngũ Đảo Ngọc Plus sẵn sàng lắng nghe ý tưởng của bạn.
                    </p>
                  </div>
                  <Link
                    href="/lien-he"
                    className="rounded-full bg-foam px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-mist"
                  >
                    Liên hệ ngay ↗
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>

      <RelatedInsights currentSlug={article.slug} />
    </>
  );
}
