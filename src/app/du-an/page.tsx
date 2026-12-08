import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Dự án",
  description:
    "Không gian mang dấu ấn riêng. Mỗi dự án là một câu trả lời khác nhau cho bối cảnh, con người và cách sống.",
};

export default function ProjectsPage() {
  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[78svh] overflow-hidden pt-20 md:min-h-[88svh]">
        <Image
          src={featured.cover}
          alt={featured.title}
          fill
          priority
          className="object-cover hero-kenburns"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/55 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/35" />

        <div className="shell relative flex min-h-[calc(78svh-5rem)] flex-col justify-end pb-14 pt-28 text-foam md:min-h-[calc(88svh-5rem)] md:pb-20">
          <div className="reveal flex items-center gap-3">
            <span className="h-px w-10 bg-brass/80" />
            <p className="eyebrow eyebrow-light">Dự án tiêu biểu</p>
          </div>
          <h1 className="reveal reveal-delay mt-5 max-w-4xl font-display text-4xl leading-[1.06] tracking-tight md:text-6xl lg:text-7xl">
            Không gian mang dấu ấn{" "}
            <em className="italic text-brass">riêng.</em>
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-xl text-base leading-relaxed text-foam/72 md:text-lg">
            Mỗi công trình là một câu trả lời cho bối cảnh, con người và cách
            sống — được Đảo Ngọc Plus kiến tạo với sự chỉn chu từ ý tưởng đến
            bàn giao.
          </p>
          <div className="reveal reveal-delay-2 mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-foam/15 pt-8">
            <div className="flex flex-wrap gap-8 md:gap-12">
              <div>
                <p className="font-display text-3xl text-brass md:text-4xl">
                  {String(projects.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-foam/50">
                  Công trình
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-brass md:text-4xl">
                  ĐN
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-foam/50">
                  Đà Nẵng
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-brass md:text-4xl">
                  01
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-foam/50">
                  Đầu mối
                </p>
              </div>
            </div>
            <a
              href="#danh-sach-du-an"
              className="text-sm text-foam/70 transition hover:text-foam"
            >
              Khám phá bộ sưu tập ↓
            </a>
          </div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="border-b border-ink/8 bg-foam">
        <div className="shell grid gap-8 py-12 md:grid-cols-[1fr_1.2fr] md:items-end md:py-16">
          <div>
            <p className="eyebrow">Bộ sưu tập</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Những không gian đã hiện thực hóa
            </h2>
          </div>
          <p className="max-w-xl text-ink/65 leading-relaxed md:justify-self-end md:text-right">
            Từ căn hộ đô thị đến villa ven biển — mỗi dự án giữ một ngôn ngữ vật
            liệu, ánh sáng và công năng riêng, nhưng cùng một chuẩn mực nghề
            của {site.name}.
          </p>
        </div>
      </section>

      {/* Featured project */}
      <section id="danh-sach-du-an" className="section-space scroll-mt-24">
        <div className="shell">
          <Link
            href={`/du-an/${featured.slug}`}
            className="group grid items-stretch gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-[5/4] lg:aspect-auto lg:min-h-[560px]">
              <Image
                src={featured.cover}
                alt={featured.title}
                fill
                className="object-cover transition duration-[1.1s] ease-out group-hover:scale-[1.04]"
                sizes="(max-width:1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-80 transition group-hover:opacity-90" />
              <span className="absolute left-6 top-6 rounded-full border border-foam/25 bg-ink/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foam backdrop-blur-sm">
                Nổi bật
              </span>
            </div>

            <div className="flex flex-col justify-center lg:py-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-jade">
                01 — {featured.category}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight transition group-hover:text-jade md:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm uppercase tracking-[0.16em] text-ink/40">
                {featured.location} · {featured.year}
              </p>
              <p className="mt-6 max-w-md text-ink/65 leading-relaxed">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-jade px-5 py-3 text-sm font-semibold text-foam transition group-hover:bg-jade-deep">
                Xem chi tiết
                <ArrowUpRight
                  size={16}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Remaining projects — editorial rows */}
      <section className="pb-8 md:pb-12">
        <div className="shell space-y-16 md:space-y-24">
          {rest.map((project, index) => {
            const number = String(index + 2).padStart(2, "0");
            const reverse = index % 2 === 1;

            return (
              <Link
                key={project.slug}
                href={`/du-an/${project.slug}`}
                className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-[1.1s] ease-out group-hover:scale-[1.04]"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/10" />
                </div>

                <div className={reverse ? "lg:order-1 lg:text-right" : ""}>
                  <div
                    className={`flex items-center gap-3 ${
                      reverse ? "lg:justify-end" : ""
                    }`}
                  >
                    <span className="font-display text-4xl text-jade/25 md:text-5xl">
                      {number}
                    </span>
                    <span className="h-px flex-1 max-w-[4rem] bg-ink/15" />
                    <p className="text-[11px] uppercase tracking-[0.2em] text-ink/45">
                      {project.category}
                    </p>
                  </div>
                  <h2 className="mt-5 font-display text-3xl leading-tight transition group-hover:text-jade md:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm uppercase tracking-[0.16em] text-ink/40">
                    {project.location} · {project.year}
                  </p>
                  <p
                    className={`mt-5 max-w-md text-ink/65 leading-relaxed ${
                      reverse ? "lg:ml-auto" : ""
                    }`}
                  >
                    {project.excerpt}
                  </p>
                  <span
                    className={`mt-7 inline-flex items-center gap-2 text-sm font-medium text-jade ${
                      reverse ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    Khám phá dự án
                    <ArrowUpRight
                      size={16}
                      className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 bg-jade-deep text-foam">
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
