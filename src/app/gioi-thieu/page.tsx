import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  brandStory,
  missionVision,
  reasons,
  services,
  site,
  stats,
  testimonials,
  values,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Giới thiệu công ty thiết kế xây dựng tại Đà Nẵng",
  description:
    "Đảo Ngọc Plus là đơn vị thiết kế kiến trúc, nội thất và thi công tại Đà Nẵng. Xem sứ mệnh, giá trị làm việc và cách đội ngũ đồng hành cùng gia chủ.",
  alternates: { canonical: "/gioi-thieu/" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[78svh] overflow-hidden pt-20 md:min-h-[86svh]">
        <Image
          src="/images/hero/hero-residence.png"
          alt="Công trình Đảo Ngọc Plus"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

        <div className="shell relative flex min-h-[calc(78svh-5rem)] flex-col justify-end pb-14 pt-28 text-foam md:min-h-[calc(86svh-5rem)] md:pb-20">
          <p className="eyebrow eyebrow-light">Giới thiệu</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
            Kiến trúc bắt đầu từ sự{" "}
            <em className="italic text-brass">thấu hiểu.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foam/75 md:text-xl">
            Chúng tôi là đội ngũ kiến trúc sư, kỹ sư và người làm nghề cùng chung
            niềm tin: không gian tốt có thể làm cuộc sống tốt hơn.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/lien-he"
              className="rounded-full bg-foam px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              Trao đổi dự án ↗
            </Link>
            <Link
              href="/du-an"
              className="rounded-full border border-foam/35 px-6 py-3 text-sm text-foam transition hover:bg-foam/10"
            >
              Xem dự án
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-jade-deep text-foam">
        <div className="shell grid gap-8 py-12 md:grid-cols-3 md:gap-6 md:py-14">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-5xl font-bold text-brass md:text-6xl">
                {s.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-foam/55">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand story */}
      <section className="section-space">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-jade" />
              <p className="eyebrow">{brandStory.eyebrow}</p>
            </div>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight md:text-5xl">
              {brandStory.title}
            </h2>
            <div className="mt-8 space-y-5 text-ink/70 leading-relaxed">
              {brandStory.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/hero/project-courtyard.png"
                alt="Không gian đại diện triết lý Đảo Ngọc Plus"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 45vw"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-ink p-5 text-foam shadow-xl md:left-8 md:right-auto md:max-w-xs">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brass">
                Design philosophy
              </p>
              <p className="mt-2 font-display text-xl leading-snug">
                Đẹp để sống.
                <br />
                Thông minh để đầu tư.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-mist section-space">
        <div className="shell">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Định hướng</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Sứ mệnh & tầm nhìn
            </h2>
            <p className="mt-4 text-ink/65">
              Hai trụ cột giúp Đảo Ngọc Plus giữ vững cách làm nghề qua từng
              dự án.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {missionVision.map((item) => (
              <article
                key={item.label}
                className="rounded-[1.75rem] bg-foam p-8 md:p-10"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-jade">
                  {item.label}
                </p>
                <h3 className="mt-4 font-display text-2xl leading-snug md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/65 md:text-base">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Giá trị cốt lõi</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Điều định hướng mọi quyết định.
            </h2>
            <p className="mt-4 text-ink/65">
              Ba nguyên tắc được giữ xuyên suốt từ nét phác đầu tiên đến ngày
              bàn giao.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-[1.5rem] border border-ink/10 bg-foam/70 p-7"
              >
                <span className="font-display text-sm tracking-[0.2em] text-jade">
                  {value.number}
                </span>
                <h3 className="mt-4 font-display text-2xl">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {value.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-ink text-foam section-space">
        <div className="shell">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow eyebrow-light">Vì sao chọn chúng tôi</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Một hệ sinh thái cho tài sản của bạn.
            </h2>
            <p className="mt-4 text-foam/65">
              Không chỉ tạo ra một căn nhà đẹp. Chúng tôi quan tâm đến giá trị sử
              dụng, khả năng khai thác và giá trị tài sản theo thời gian.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="rounded-[1.5rem] border border-foam/10 bg-foam/5 p-6 md:p-8"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-brass">
                  {reason.number} / {reason.category}
                </p>
                <h3 className="mt-4 font-display text-xl md:text-2xl">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foam/65">
                  {reason.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Dịch vụ của chúng tôi</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl">
                Một đầu mối, một hành trình trọn vẹn.
              </h2>
              <p className="mt-4 text-ink/65">
                Từ ý tưởng ban đầu đến công trình hoàn thiện, mỗi giai đoạn đều
                được kiểm soát bằng một hệ tiêu chuẩn thống nhất.
              </p>
            </div>
            <Link
              href="/dich-vu"
              className="text-jade underline-offset-4 hover:underline"
            >
              Xem chi tiết dịch vụ ↗
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/dich-vu"
                className="group relative min-h-[260px] overflow-hidden rounded-[1.75rem]"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <span className="inline-flex w-fit rounded-full bg-foam/95 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-ink">
                    {service.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-foam md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-foam/70">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-ink/10 bg-mist/60 section-space">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Cách chúng tôi làm nghề</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Làm nghề bằng sự tử tế và trách nhiệm.
            </h2>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Không chạy theo hình thức ngắn hạn, chúng tôi tìm lời giải vừa vặn
              cho con người, địa điểm và ngân sách. Mỗi quyết định thiết kế đều
              được kiểm chứng bằng công năng, kỹ thuật và khả năng thi công.
            </p>
            <p className="mt-4 text-ink/70 leading-relaxed">
              Sự minh bạch được giữ xuyên suốt để khách hàng luôn hiểu công trình
              của mình đang đi đến đâu — từ dự toán, tiến độ đến nghiệm thu.
            </p>
            <Link
              href="/quy-trinh"
              className="mt-8 inline-flex rounded-full bg-jade px-6 py-3 text-sm font-semibold text-foam transition hover:bg-jade-deep"
            >
              Xem quy trình làm việc ↗
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Một đầu mối chịu trách nhiệm",
              "Dự toán minh bạch theo hạng mục",
              "Báo cáo tiến độ định kỳ",
              "Bảo hành và hỗ trợ sau bàn giao",
            ].map((item, index) => (
              <div
                key={item}
                className="rounded-[1.25rem] bg-foam p-6 shadow-[0_1px_0_rgba(12,31,26,0.06)]"
              >
                <span className="font-display text-2xl text-jade/30">
                  0{index + 1}
                </span>
                <p className="mt-3 font-medium leading-snug text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Ý kiến khách hàng</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Những lời chia sẻ sau hành trình đồng hành.
            </h2>
            <p className="mt-4 text-ink/65">
              Mỗi phản hồi là lời nhắc chúng tôi giữ vững tiêu chuẩn nghề và sự
              chỉn chu trong từng công trình.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="flex h-full flex-col rounded-[1.5rem] bg-mist/70 p-7"
              >
                <p className="text-4xl leading-none text-jade/35">“</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75 md:text-[15px]">
                  {item.quote}
                </p>
                <footer className="mt-6 border-t border-ink/10 pt-5">
                  <p className="font-display text-lg">{item.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/45">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-jade-deep text-foam">
        <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass">
              Cùng bắt đầu
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Hãy kể cho chúng tôi về ý tưởng của bạn.
            </h2>
            <p className="mt-4 text-foam/70">
              Văn phòng: {site.address} · {site.phone} · {site.email}
            </p>
          </div>
          <Link
            href="/lien-he"
            className="inline-flex rounded-full bg-foam px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            Liên hệ tư vấn ↗
          </Link>
        </div>
      </section>
    </>
  );
}
