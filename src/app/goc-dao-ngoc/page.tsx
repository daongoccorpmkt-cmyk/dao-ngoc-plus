import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SitePagination } from "@/components/site-pagination";
import { getInsightsPage, insights, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Góc Đảo Ngọc",
  description:
    "Kiến thức & cảm hứng — góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững.",
};

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.page) ? params.page[0] : params.page;
  const requested = Number.parseInt(raw ?? "1", 10);
  const { items, page, totalPages, total, startIndex } = getInsightsPage(
    Number.isFinite(requested) ? requested : 1,
  );

  const heroImage = insights[0]?.image ?? "/images/hero/hero-residence.png";
  const [featured, ...rest] = items;

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[62svh] overflow-hidden pt-20 md:min-h-[72svh]">
        <Image
          src={heroImage}
          alt="Góc Đảo Ngọc"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/58 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

        <div className="shell relative flex min-h-[calc(62svh-5rem)] flex-col justify-end pb-12 pt-28 text-foam md:min-h-[calc(72svh-5rem)] md:pb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass/80" />
            <p className="eyebrow eyebrow-light">Góc Đảo Ngọc</p>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl">
            Kiến thức &{" "}
            <em className="italic text-brass">cảm hứng</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foam/70 md:text-lg">
            Góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững — chia
            sẻ từ hành trình đồng hành của {site.name} tại Đà Nẵng.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-foam/15 pt-6 text-sm text-foam/55">
            <p>
              <span className="font-display text-2xl text-brass">
                {String(total).padStart(2, "0")}
              </span>
              <span className="ml-2 uppercase tracking-[0.16em]">bài viết</span>
            </p>
            <span className="hidden h-4 w-px bg-foam/20 sm:block" />
            <p className="uppercase tracking-[0.16em]">
              {totalPages > 1
                ? `${total} bài · ${totalPages} trang`
                : "Cập nhật liên tục"}
            </p>
          </div>
        </div>
      </section>

      {/* Listing */}
      <section id="danh-sach-bai-viet" className="section-space scroll-mt-24">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Thư viện bài viết</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Đọc & khám phá
              </h2>
            </div>
            <p className="text-sm text-ink/50">
              Hiển thị{" "}
              <span className="font-medium text-ink">
                {total === 0 ? 0 : startIndex + 1}–
                {Math.min(startIndex + items.length, total)}
              </span>{" "}
              trong {total} bài viết
            </p>
          </div>

          {items.length === 0 ? (
            <div className="rounded-[1.5rem] bg-mist/60 px-8 py-16 text-center">
              <p className="font-display text-2xl">
                Chưa có bài viết trên trang này
              </p>
              <Link
                href="/goc-dao-ngoc"
                className="mt-4 inline-block text-jade hover:underline"
              >
                Về trang đầu
              </Link>
            </div>
          ) : (
            <div className="space-y-7">
              {featured ? (
                <Link
                  href={`/goc-dao-ngoc/${featured.slug}`}
                  className="group grid overflow-hidden rounded-[1.75rem] bg-mist/50 transition hover:bg-mist lg:grid-cols-[1.25fr_0.95fr]"
                >
                  <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[380px]">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      className="object-cover transition duration-[1s] ease-out group-hover:scale-[1.03]"
                      sizes="(max-width:1024px) 100vw, 55vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/10" />
                    <span className="absolute left-5 top-5 rounded-full border border-foam/25 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-foam backdrop-blur-sm">
                      {page === 1 ? "Nổi bật" : String(startIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-jade">
                      {featured.category}
                    </p>
                    <h3 className="mt-3 font-display text-2xl leading-snug transition group-hover:text-jade md:text-4xl">
                      {featured.title}
                    </h3>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink/60 md:text-base">
                      {featured.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-jade">
                      Đọc bài viết
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </Link>
              ) : null}

              {rest.length > 0 ? (
                <div className="grid gap-7 sm:grid-cols-2">
                  {rest.map((article, index) => {
                    const order = startIndex + index + 2;
                    return (
                      <Link
                        key={article.slug}
                        href={`/goc-dao-ngoc/${article.slug}`}
                        className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-mist/50 transition hover:bg-mist"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover transition duration-[1s] ease-out group-hover:scale-[1.04]"
                            sizes="(max-width:640px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-80" />
                          <span className="absolute left-5 top-5 rounded-full border border-foam/25 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-foam backdrop-blur-sm">
                            {String(order).padStart(2, "0")}
                          </span>
                          <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-foam text-ink opacity-0 transition group-hover:opacity-100">
                            <ArrowUpRight size={18} />
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-6 md:p-7">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-jade">
                            {article.category}
                          </p>
                          <h3 className="mt-2 font-display text-xl leading-snug transition group-hover:text-jade md:text-2xl">
                            {article.title}
                          </h3>
                          <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-ink/60">
                            {article.summary}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-jade">
                            Đọc bài
                            <ArrowUpRight
                              size={15}
                              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          )}

          <SitePagination
            page={page}
            totalPages={totalPages}
            basePath="/goc-dao-ngoc"
            label="Phân trang bài viết"
          />
        </div>
      </section>
    </>
  );
}
