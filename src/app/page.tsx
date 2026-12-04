import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import {
  insights,
  processSteps,
  projects,
  reasons,
  services,
  stats,
} from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* Hero — full-bleed, brand-first */}
      <section className="relative min-h-[100svh] overflow-hidden grain">
        <Image
          src="/images/hero/hero-residence.png"
          alt="Công trình nhà ở hiện đại hòa cùng cảnh quan"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

        <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-24 pt-32 text-foam md:pb-28">
          <p className="reveal eyebrow eyebrow-light">
            Kiến trúc · Thi công · Nội thất
          </p>
          <h1 className="reveal reveal-delay mt-5 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Đảo Ngọc Plus
          </h1>
          <p className="reveal reveal-delay mt-4 max-w-2xl font-serif text-2xl italic text-foam/90 md:text-3xl">
            Kiến tạo không gian sống, nâng tầm giá trị.
          </p>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-foam/75 md:text-lg">
            Chúng tôi thiết kế và xây dựng những công trình cân bằng giữa thẩm
            mỹ, công năng và cảm xúc sống.
          </p>
          <div className="reveal reveal-delay-2 mt-8 flex flex-wrap gap-3">
            <Link
              href="/du-an"
              className="rounded-full bg-foam px-6 py-3 text-sm font-medium text-ink transition hover:bg-mist"
            >
              Khám phá dự án ↗
            </Link>
            <Link
              href="/lien-he"
              className="rounded-full border border-foam/40 px-6 py-3 text-sm text-foam transition hover:bg-foam/10"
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

      {/* Intro */}
      <section id="gioi-thieu" className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow">Về chúng tôi</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Đem giá trị chân thật.
              <br />
              Chạm cảm hứng trong{" "}
              <em className="font-serif italic text-jade">từng công trình.</em>
            </h2>
          </div>
          <div className="space-y-5 text-ink/75 leading-relaxed">
            <p className="text-lg text-ink">
              Mỗi công trình bắt đầu từ việc thấu hiểu con người và bối cảnh nơi
              nó hiện diện.
            </p>
            <p>
              Chúng tôi theo đuổi cách làm nghề chỉn chu, minh bạch và giàu trách
              nhiệm — từ nét phác đầu tiên đến ngày bàn giao.
            </p>
            <Link
              href="/gioi-thieu"
              className="inline-flex text-jade underline-offset-4 hover:underline"
            >
              Câu chuyện của chúng tôi ↗
            </Link>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl text-jade md:text-4xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/55">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Services — alternating bands, not cards */}
      <section className="bg-ink text-foam">
        <div className="shell section-space">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-light">Năng lực</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Dịch vụ cốt lõi
              </h2>
            </div>
            <p className="max-w-sm text-foam/65">
              Giải pháp đồng bộ cho toàn bộ vòng đời của công trình.
            </p>
          </div>

          <div className="divide-y divide-foam/10">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/dich-vu"
                className="group grid gap-6 py-8 transition md:grid-cols-[88px_1fr_1.1fr] md:items-center"
              >
                <span className="font-display text-2xl text-brass">
                  {service.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl transition group-hover:text-brass">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-foam/65">
                    {service.summary}
                  </p>
                </div>
                <div className="relative hidden aspect-[16/9] overflow-hidden rounded-xl md:block">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="40vw"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — horizontal scroll strip */}
      <section className="section-space overflow-hidden">
        <div className="shell mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Dự án tiêu biểu</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Những không gian{" "}
              <em className="font-serif italic text-jade">được tạo nên để sống.</em>
            </h2>
          </div>
          <Link
            href="/du-an"
            className="text-jade underline-offset-4 hover:underline"
          >
            Xem tất cả dự án ↗
          </Link>
        </div>

        <div className="flex gap-5 overflow-x-auto px-5 pb-4 md:px-8 snap-x snap-mandatory">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/du-an/${project.slug}`}
              className="group relative min-w-[78vw] snap-start overflow-hidden rounded-2xl sm:min-w-[420px] md:min-w-[480px]"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-foam">
                  <p className="text-xs uppercase tracking-[0.18em] text-foam/65">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{project.title}</h3>
                  <p className="mt-1 text-sm text-foam/70">
                    {project.location} · {project.year}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-mist/70 section-space">
        <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vì sao Đảo Ngọc Plus</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              Một hệ sinh thái cho tài sản của bạn.
            </h2>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Không chỉ tạo ra một căn nhà đẹp. Chúng tôi quan tâm đến giá trị sử
              dụng, khả năng khai thác và giá trị tài sản theo thời gian.
            </p>
            <figure className="relative mt-10 aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero/project-courtyard.png"
                alt="Không gian đại diện cho triết lý thiết kế Đảo Ngọc Plus"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 45vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 text-foam">
                <small className="text-[10px] uppercase tracking-[0.2em] text-foam/60">
                  Design philosophy
                </small>
                <strong className="mt-2 block font-display text-2xl leading-snug">
                  Đẹp để sống.
                  <br />
                  Thông minh để đầu tư.
                </strong>
              </figcaption>
            </figure>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="rounded-2xl bg-foam/80 p-6 shadow-[0_1px_0_rgba(12,31,26,0.06)]"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-jade">
                  {reason.number} / {reason.category}
                </p>
                <h3 className="mt-4 font-display text-xl leading-snug">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {reason.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="section-space">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Góc Đảo Ngọc</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Kiến thức & cảm hứng
              </h2>
            </div>
            <p className="max-w-sm text-ink/65">
              Những góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững
              của công trình.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {insights.map((article, index) => (
              <Link
                key={article.slug}
                href={`/goc-dao-ngoc/${article.slug}`}
                className={`group overflow-hidden rounded-2xl bg-mist/50 ${
                  index === 0 ? "lg:col-span-1" : ""
                }`}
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
                  <h3 className="mt-3 font-display text-xl leading-snug group-hover:text-jade">
                    {article.title}
                  </h3>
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
        </div>
      </section>

      {/* Process preview */}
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

          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="relative">
                <span className="font-display text-5xl text-brass/80">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foam/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
