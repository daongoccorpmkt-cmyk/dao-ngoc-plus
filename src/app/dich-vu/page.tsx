import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { processAssurances, services, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Dịch vụ thiết kế kiến trúc, nội thất và thi công tại Đà Nẵng",
  description:
    "Dịch vụ của Đảo Ngọc Plus tại Đà Nẵng: thiết kế kiến trúc, thiết kế nội thất, thi công trọn gói và cải tạo công trình theo một đầu mối.",
  alternates: { canonical: "/dich-vu/" },
};

export default function ServicesPage() {
  const heroImage = services[0]?.image ?? "/images/hero/hero-residence.png";

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[68svh] overflow-hidden pt-20 md:min-h-[78svh]">
        <Image
          src={heroImage}
          alt="Dịch vụ thiết kế và thi công Đảo Ngọc Plus"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/58 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/35" />

        <div className="shell relative flex min-h-[calc(68svh-5rem)] flex-col justify-end pb-12 pt-28 text-foam md:min-h-[calc(78svh-5rem)] md:pb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass/80" />
            <p className="eyebrow eyebrow-light">Dịch vụ</p>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
            Một đầu mối, một hành trình{" "}
            <em className="italic text-brass">trọn vẹn.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foam/70 md:text-lg">
            Từ ý tưởng đến công trình hoàn thiện — kiến trúc, nội thất và thi
            công được kiểm soát bằng một hệ tiêu chuẩn thống nhất của{" "}
            {site.name}.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#dich-vu-chinh"
              className="rounded-full bg-foam px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              Xem dịch vụ ↓
            </a>
            <Link
              href="/lien-he"
              className="rounded-full border border-foam/35 px-6 py-3 text-sm text-foam transition hover:bg-foam/10"
            >
              Tư vấn dự án
            </Link>
          </div>
        </div>
      </section>

      {/* Jump nav */}
      <section className="border-b border-ink/10 bg-foam">
        <div className="shell py-6">
          <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="shrink-0 rounded-full border border-ink/10 px-4 py-2 text-sm text-ink/70 transition hover:border-jade hover:text-jade"
              >
                <span className="mr-2 text-jade/50">{service.number}</span>
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-space border-b border-ink/8">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Phạm vi đồng hành</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Bốn dịch vụ, một chuẩn mực nghề
            </h2>
          </div>
          <p className="max-w-xl text-ink/65 leading-relaxed lg:justify-self-end">
            Chúng tôi không tách rời thiết kế và thi công. Mỗi hạng mục được
            phát triển trong cùng một ngôn ngữ không gian — để công trình đẹp,
            thực tế và dễ vận hành lâu dài.
          </p>
        </div>

        <div className="shell mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="group rounded-[1.5rem] bg-mist/60 p-6 transition hover:bg-mist"
            >
              <p className="font-display text-3xl text-jade/30 transition group-hover:text-jade/50">
                {service.number}
              </p>
              <h3 className="mt-4 font-display text-xl leading-snug group-hover:text-jade">
                {service.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/55">
                {service.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-jade">
                Chi tiết
                <ArrowUpRight
                  size={14}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Detailed services */}
      <div id="dich-vu-chinh">
        {services.map((service, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`scroll-mt-28 ${
                reverse ? "bg-mist/35" : "bg-transparent"
              }`}
            >
              <div className="shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-[5/4] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                  <span className="absolute left-6 top-6 rounded-full border border-foam/25 bg-ink/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foam backdrop-blur-sm">
                    Dịch vụ {service.number}
                  </span>
                </div>

                <div className={reverse ? "lg:order-1" : undefined}>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl text-jade/25 md:text-6xl">
                      {service.number}
                    </span>
                    <span className="h-px flex-1 max-w-16 bg-ink/15" />
                  </div>
                  <h2 className="mt-4 font-display text-3xl md:text-5xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-ink/65 leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="mt-8 space-y-4">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 border-b border-ink/8 pb-4 text-sm text-ink/75 last:border-0 last:pb-0"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-jade" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/lien-he"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-jade transition hover:text-jade-deep"
                  >
                    Trao đổi về dịch vụ này
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Assurances */}
      <section className="bg-jade-deep text-foam">
        <div className="shell py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass">
              Cam kết vận hành
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Minh bạch ở mỗi bước triển khai
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processAssurances.map((item) => (
              <p
                key={item}
                className="rounded-[1.25rem] border border-foam/10 bg-foam/5 px-5 py-5 text-sm leading-relaxed text-foam/75"
              >
                <span className="mr-2 text-brass">✓</span>
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
