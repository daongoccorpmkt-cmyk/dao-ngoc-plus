import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectsPagination } from "@/components/projects-pagination";
import { getProjectsPage, projects, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Dự án",
  description:
    "Không gian mang dấu ấn riêng. Mỗi dự án là một câu trả lời khác nhau cho bối cảnh, con người và cách sống.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.page) ? params.page[0] : params.page;
  const requested = Number.parseInt(raw ?? "1", 10);
  const { items, page, totalPages, total, startIndex } =
    getProjectsPage(Number.isFinite(requested) ? requested : 1);

  const heroCover = projects[0]?.cover ?? "/images/hero/hero-residence.png";

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[62svh] overflow-hidden pt-20 md:min-h-[70svh]">
        <Image
          src={heroCover}
          alt="Dự án Đảo Ngọc Plus"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/40" />

        <div className="shell relative flex min-h-[calc(62svh-5rem)] flex-col justify-end pb-12 pt-28 text-foam md:min-h-[calc(70svh-5rem)] md:pb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass/80" />
            <p className="eyebrow eyebrow-light">Portfolio</p>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl">
            Dự án{" "}
            <em className="italic text-brass">đã hoàn thiện</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foam/70 md:text-lg">
            Bộ sưu tập công trình thiết kế và thi công của {site.name} tại Đà
            Nẵng — mỗi không gian mang dấu ấn riêng của gia chủ.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-foam/15 pt-6 text-sm text-foam/55">
            <p>
              <span className="font-display text-2xl text-brass">
                {String(total).padStart(2, "0")}
              </span>
              <span className="ml-2 uppercase tracking-[0.16em]">
                công trình
              </span>
            </p>
            <span className="hidden h-4 w-px bg-foam/20 sm:block" />
            <p className="uppercase tracking-[0.16em]">
              {totalPages > 1
                ? `${total} dự án · ${totalPages} trang`
                : "Cập nhật liên tục"}
            </p>
          </div>
        </div>
      </section>

      {/* Listing */}
      <section id="danh-sach-du-an" className="section-space scroll-mt-24">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Danh mục dự án</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Khám phá công trình
              </h2>
            </div>
            <p className="text-sm text-ink/50">
              Hiển thị{" "}
              <span className="font-medium text-ink">
                {startIndex + 1}–
                {Math.min(startIndex + items.length, total)}
              </span>{" "}
              trong {total} dự án
            </p>
          </div>

          {items.length === 0 ? (
            <div className="rounded-[1.5rem] bg-mist/60 px-8 py-16 text-center">
              <p className="font-display text-2xl">Chưa có dự án trên trang này</p>
              <Link href="/du-an" className="mt-4 inline-block text-jade hover:underline">
                Về trang đầu
              </Link>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-2">
              {items.map((project, index) => {
                const order = startIndex + index + 1;
                return (
                  <Link
                    key={project.slug}
                    href={`/du-an/${project.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-mist/50 transition hover:bg-mist"
                  >
                    <div className="relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={project.cover}
                        alt={project.title}
                        fill
                        className="object-cover transition duration-[1s] ease-out group-hover:scale-[1.04]"
                        sizes="(max-width:640px) 100vw, 50vw"
                        priority={page === 1 && index < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent opacity-80 transition group-hover:opacity-90" />
                      <span className="absolute left-5 top-5 rounded-full border border-foam/25 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-foam backdrop-blur-sm">
                        {String(order).padStart(2, "0")}
                      </span>
                      <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-foam text-ink opacity-0 transition group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-jade">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl leading-snug transition group-hover:text-jade md:text-[1.65rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-ink/40">
                        {project.location} · {project.year}
                      </p>
                      <p className="mt-4 line-clamp-2 flex-1 text-sm leading-relaxed text-ink/60">
                        {project.excerpt}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-jade">
                        Xem dự án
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
          )}

          <ProjectsPagination page={page} totalPages={totalPages} />
        </div>
      </section>

      {/* Closing */}
      <section className="bg-jade-deep text-foam">
        <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass">
              Dự án của bạn
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Sẵn sàng viết tiếp câu chuyện không gian mới?
            </h2>
            <p className="mt-4 text-foam/65">
              Hãy kể về mảnh đất, nhu cầu sống và cảm hứng của bạn — chúng tôi
              sẽ đồng hành từ bản vẽ đến công trình hoàn thiện.
            </p>
          </div>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 rounded-full bg-foam px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            Trao đổi với chúng tôi
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
