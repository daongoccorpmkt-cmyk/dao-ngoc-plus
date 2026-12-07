import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import { HomeMarquee } from "@/components/home/marquee";
import {
  insights,
  processAssurances,
  processSteps,
  projects,
  reasons,
  services,
  site,
  stats,
  values,
} from "@/data/site";

const journey = [
  {
    title: "Thấu hiểu bối cảnh",
    body: "Khảo sát đất, khí hậu Đà Nẵng và thói quen sống của gia chủ trước khi phác ý tưởng.",
  },
  {
    title: "Thiết kế đồng bộ",
    body: "Kiến trúc và nội thất được phát triển cùng một ngôn ngữ vật liệu, ánh sáng và công năng.",
  },
  {
    title: "Thi công kiểm soát",
    body: "Một đầu mối chịu trách nhiệm tiến độ, chất lượng và chi phí đến ngày bàn giao.",
  },
];

export default function HomePage() {
  const featured = projects[0];
  const restProjects = projects.slice(1);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative min-h-[100svh] overflow-hidden grain">
        <Image
          src="/images/hero/hero-residence.png"
          alt="Công trình nhà ở hiện đại hòa cùng cảnh quan"
          fill
          priority
          className="object-cover hero-kenburns"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/35" />

        <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-24 pt-32 text-foam md:pb-28">
          <p className="reveal eyebrow eyebrow-light">
            Kiến trúc · Thi công · Nội thất
          </p>
          <h1 className="reveal reveal-delay mt-5 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
            Đảo Ngọc Plus
          </h1>
          <p className="reveal reveal-delay mt-5 max-w-2xl text-2xl font-medium leading-snug text-foam/92 md:text-3xl">
            Kiến tạo không gian sống, nâng tầm giá trị.
          </p>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-foam/72 md:text-lg">
            Chúng tôi thiết kế và xây dựng những công trình cân bằng giữa thẩm
            mỹ, công năng và cảm xúc sống.
          </p>
          <div className="reveal reveal-delay-2 mt-9 flex flex-wrap gap-3">
            <Link
              href="/du-an"
              className="rounded-full bg-foam px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              Khám phá dự án ↗
            </Link>
            <Link
              href="/lien-he"
              className="rounded-full border border-foam/40 px-7 py-3.5 text-sm font-medium text-foam transition hover:bg-foam/10"
            >
              Bắt đầu dự án
            </Link>
          </div>
        </div>

        <a
          href="#gioi-thieu"
          className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.2em] text-foam/70"
        >
          Cuộn để khám phá ↓
        </a>
      </section>

      {/* 2. Marquee */}
      <HomeMarquee />

      {/* 3. Intro + story */}
      <section id="gioi-thieu" className="relative overflow-hidden section-space">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-jade/10 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-brass/15 blur-3xl" />
        </div>

        <div className="shell relative">
          <div className="overflow-hidden rounded-[2rem] border border-ink/8 bg-foam/70 shadow-[0_30px_80px_-40px_rgba(12,31,26,0.35)] backdrop-blur-sm md:rounded-[2.5rem]">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative order-2 min-h-[420px] overflow-hidden lg:order-1 lg:min-h-full">
                <Image
                  src="/images/hero/project-courtyard.png"
                  alt="Không gian đại diện cho triết lý thiết kế Đảo Ngọc Plus"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 55vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink/10" />

                <div className="absolute left-5 top-5 rounded-full bg-foam/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink md:left-7 md:top-7">
                  Architecture & Build
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end gap-4 md:bottom-7 md:left-7 md:right-7">
                  <div className="max-w-xs flex-1 rounded-2xl bg-ink/90 p-5 text-foam backdrop-blur-md">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brass">
                      Design philosophy
                    </p>
                    <p className="mt-2 font-display text-xl leading-snug">
                      Đẹp để sống.
                      <br />
                      Thông minh để đầu tư.
                    </p>
                  </div>
                  <div className="relative hidden h-36 w-28 shrink-0 overflow-hidden rounded-2xl border-4 border-foam shadow-xl md:block lg:h-40 lg:w-32">
                    <Image
                      src="/images/projects/yen-khe-cover.jpg"
                      alt="Chi tiết công trình Villa Yên Khê"
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                </div>
              </div>

              <div className="order-1 flex flex-col justify-center px-6 py-10 sm:px-10 lg:order-2 lg:px-12 lg:py-16 xl:px-14">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-jade" />
                  <p className="eyebrow">Về chúng tôi</p>
                </div>

                <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.12] md:text-5xl">
                  Đem giá trị chân thật.
                  <br />
                  Chạm cảm hứng trong{" "}
                  <em className="italic text-jade">từng công trình.</em>
                </h2>

                <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
                  Mỗi công trình bắt đầu từ việc thấu hiểu con người và bối cảnh
                  nơi nó hiện diện. Chúng tôi theo đuổi cách làm nghề chỉn chu,
                  minh bạch và giàu trách nhiệm — từ nét phác đầu tiên đến ngày
                  bàn giao.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3 border-y border-ink/10 py-5">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-2xl text-jade md:text-3xl">
                        {s.value}
                      </p>
                      <p className="mt-1 text-[10px] uppercase leading-snug tracking-[0.12em] text-ink/50 md:text-[11px]">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/gioi-thieu"
                    className="inline-flex rounded-full bg-jade px-6 py-3 text-sm font-semibold text-foam transition hover:bg-jade-deep"
                  >
                    Câu chuyện của chúng tôi ↗
                  </Link>
                  <Link
                    href="/du-an"
                    className="text-sm font-medium text-ink/60 underline-offset-4 transition hover:text-jade hover:underline"
                  >
                    Xem dự án tiêu biểu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Journey strip */}
      <section className="bg-mist section-space">
        <div className="shell">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Hành trình</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Từ ý tưởng đến không gian hoàn thiện
            </h2>
            <p className="mt-4 text-ink/65">
              Ba lớp công việc song hành để mỗi công trình vừa đẹp, vừa dùng tốt,
              vừa giữ giá trị theo thời gian.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {journey.map((item, index) => (
              <article
                key={item.title}
                className="relative border-t-2 border-jade pt-6"
              >
                <span className="font-display text-4xl text-jade/25">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Services — visual featured */}
      <section className="overflow-hidden bg-ink text-foam">
        <div className="shell section-space">
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-light">Năng lực</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl">
                Dịch vụ cốt lõi
              </h2>
            </div>
            <p className="max-w-sm text-foam/60">
              Giải pháp đồng bộ cho toàn bộ vòng đời của công trình — một đầu
              mối, một tiêu chuẩn.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/dich-vu"
                className="group relative min-h-[280px] overflow-hidden rounded-[1.75rem]"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
                <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-8">
                  <span className="inline-flex w-fit rounded-full bg-foam/95 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-ink">
                    {service.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-foam/70 opacity-90 transition md:translate-y-1 md:opacity-80 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured project spotlight — new */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Dự án nổi bật</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Spotlight: {featured.title}
              </h2>
            </div>
            <Link
              href={`/du-an/${featured.slug}`}
              className="text-jade underline-offset-4 hover:underline"
            >
              Xem chi tiết ↗
            </Link>
          </div>

          <Link
            href={`/du-an/${featured.slug}`}
            className="group relative block overflow-hidden rounded-[2rem]"
          >
            <div className="relative aspect-[16/10] md:aspect-[21/9]">
              <Image
                src={featured.cover}
                alt={featured.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
              <div className="absolute inset-0 flex items-end p-6 md:p-12">
                <div className="max-w-xl text-foam">
                  <p className="text-xs uppercase tracking-[0.2em] text-foam/65">
                    {featured.category} · {featured.location} · {featured.year}
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-foam/85 md:text-xl">
                    {featured.excerpt}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 8. Projects mosaic */}
      <section className="pb-20 md:pb-28">
        <div className="shell mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Dự án tiêu biểu</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Những không gian{" "}
              <em className="italic text-jade">được tạo nên để sống.</em>
            </h2>
          </div>
          <Link
            href="/du-an"
            className="text-jade underline-offset-4 hover:underline"
          >
            Xem tất cả dự án ↗
          </Link>
        </div>

        <div className="shell grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/du-an/${project.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem]"
            >
              <Image
                src={project.cover}
                alt={project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-foam">
                <p className="text-xs uppercase tracking-[0.18em] text-foam/65">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-2xl">{project.title}</h3>
                <p className="mt-1 text-sm text-foam/70">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Why / ecosystem */}
      <section className="bg-mist/80 section-space">
        <div className="shell">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow">Vì sao Đảo Ngọc Plus</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              Một hệ sinh thái cho tài sản của bạn.
            </h2>
            <p className="mt-5 text-ink/65">
              Không chỉ tạo ra một căn nhà đẹp. Chúng tôi quan tâm đến giá trị sử
              dụng, khả năng khai thác và giá trị tài sản theo thời gian.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="flex gap-5 rounded-[1.5rem] bg-foam/90 p-6 md:p-8"
              >
                <span className="font-display text-3xl text-jade/35 md:text-4xl">
                  {reason.number}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-jade">
                    {reason.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl md:text-2xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">
                    {reason.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Values — new */}
      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Giá trị cốt lõi</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Điều định hướng mọi quyết định.
            </h2>
            <p className="mt-5 text-ink/65">
              Ba nguyên tắc giúp mỗi công trình vừa vặn với con người, địa điểm
              và ngân sách thực tế.
            </p>
          </div>
          <div className="space-y-0 divide-y divide-ink/10">
            {values.map((value) => (
              <div
                key={value.number}
                className="grid gap-3 py-7 sm:grid-cols-[88px_1fr] sm:items-start"
              >
                <span className="font-display text-sm tracking-[0.2em] text-jade">
                  {value.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {value.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Process visual */}
      <section className="bg-jade-deep text-foam">
        <div className="shell section-space">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-light">Từ ý tưởng đến hiện thực</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Quy trình rõ ràng
              </h2>
            </div>
            <Link
              href="/quy-trinh"
              className="text-foam/80 underline-offset-4 hover:text-foam hover:underline"
            >
              Xem chi tiết ↗
            </Link>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="overflow-hidden rounded-[1.5rem] bg-ink/25"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover opacity-80"
                    sizes="25vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-foam/95 px-3 py-1 text-xs font-semibold text-ink">
                    {step.number}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foam/65">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-4 rounded-[1.5rem] border border-foam/15 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {processAssurances.map((item) => (
              <p key={item} className="text-sm text-foam/75">
                <span className="mr-2 text-brass">✓</span>
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Insights */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Góc Đảo Ngọc</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Kiến thức & cảm hứng
              </h2>
            </div>
            <Link
              href="/goc-dao-ngoc"
              className="text-jade underline-offset-4 hover:underline"
            >
              Xem tất cả bài viết ↗
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <Link
              href={`/goc-dao-ngoc/${insights[0].slug}`}
              className="group relative min-h-[420px] overflow-hidden rounded-[1.75rem]"
            >
              <Image
                src={insights[0].image}
                alt={insights[0].title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-foam md:p-9">
                <p className="text-xs uppercase tracking-[0.18em] text-foam/65">
                  {insights[0].category}
                </p>
                <h3 className="mt-3 font-display text-2xl md:text-3xl">
                  {insights[0].title}
                </h3>
                <p className="mt-3 max-w-xl text-sm text-foam/70">
                  {insights[0].summary}
                </p>
              </div>
            </Link>

            <div className="flex flex-col gap-5">
              {insights.slice(1).map((article) => (
                <Link
                  key={article.slug}
                  href={`/goc-dao-ngoc/${article.slug}`}
                  className="group grid flex-1 gap-4 overflow-hidden rounded-[1.5rem] bg-mist/60 sm:grid-cols-[140px_1fr]"
                >
                  <div className="relative min-h-[140px] sm:min-h-full">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="140px"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:pr-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-jade">
                      {article.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg leading-snug group-hover:text-jade">
                      {article.title}
                    </h3>
                    <span className="mt-3 text-sm text-jade">Đọc bài →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. Location / coverage — new */}
      <section className="border-y border-ink/10 bg-mist/50">
        <div className="shell grid gap-10 py-16 md:grid-cols-[1fr_1.1fr] md:items-center md:py-20">
          <div>
            <p className="eyebrow">Địa bàn</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Gắn bó với Đà Nẵng
            </h2>
            <p className="mt-5 max-w-md text-ink/65 leading-relaxed">
              Chúng tôi hiểu khí hậu miền Trung, thói quen sống đô thị ven biển
              và bài toán giá trị tài sản tại Đà Nẵng — để mỗi giải pháp vừa
              đẹp, vừa bền, vừa thực tế.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-foam p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Văn phòng
              </p>
              <p className="mt-3 font-display text-xl">{site.address}</p>
            </div>
            <div className="rounded-[1.5rem] bg-foam p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Liên hệ nhanh
              </p>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-3 block font-display text-xl text-jade hover:underline"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 block text-sm text-ink/60 hover:text-jade"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Contact CTA */}
      <ContactCta />
    </>
  );
}
