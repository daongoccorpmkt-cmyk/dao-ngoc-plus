import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { processAssurances, processSteps, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Quy trình thiết kế và thi công trọn gói",
  description:
    "Quy trình làm việc của Đảo Ngọc Plus: lắng nghe nhu cầu, định hình thiết kế, triển khai hồ sơ và thi công có kiểm soát đến khi bàn giao.",
  alternates: { canonical: "/quy-trinh/" },
};

export default function ProcessPage() {
  const heroImage =
    processSteps[3]?.image ?? "/images/hero/hero-residence.png";

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[68svh] overflow-hidden pt-20 md:min-h-[78svh]">
        <Image
          src={heroImage}
          alt="Quy trình làm việc Đảo Ngọc Plus"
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
            <p className="eyebrow eyebrow-light">Quy trình</p>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
            Rõ ràng trong từng bước, an tâm suốt{" "}
            <em className="italic text-brass">hành trình.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foam/70 md:text-lg">
            Một quy trình minh bạch giúp {site.name} kiểm soát chất lượng, tiến
            độ và ngân sách — để bạn luôn biết công trình đang ở đâu.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#cac-giai-doan"
              className="rounded-full bg-foam px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
            >
              Xem các giai đoạn ↓
            </a>
            <Link
              href="/lien-he"
              className="rounded-full border border-foam/35 px-6 py-3 text-sm text-foam transition hover:bg-foam/10"
            >
              Bắt đầu dự án
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline overview */}
      <section className="border-b border-ink/10 bg-foam">
        <div className="shell py-10 md:py-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <a
                key={step.number}
                href={`#buoc-${step.number}`}
                className="group relative rounded-[1.25rem] border border-ink/8 px-5 py-5 transition hover:border-jade/40 hover:bg-mist/50"
              >
                {index < processSteps.length - 1 ? (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-0 top-1/2 hidden h-px w-4 translate-x-full bg-ink/15 lg:block"
                  />
                ) : null}
                <p className="text-[11px] uppercase tracking-[0.2em] text-jade">
                  Giai đoạn {step.number}
                </p>
                <h2 className="mt-2 font-display text-xl group-hover:text-jade">
                  {step.title}
                </h2>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-space pb-8 md:pb-10">
        <div className="shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="eyebrow">Hành trình đồng hành</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Bốn giai đoạn, một chuẩn kiểm soát
            </h2>
          </div>
          <p className="max-w-xl text-ink/65 leading-relaxed lg:justify-self-end">
            Từ buổi trao đổi đầu tiên đến ngày bàn giao, mỗi bước đều có đầu ra
            rõ ràng — để quyết định được đưa ra sớm, phát sinh được trao đổi
            trước, và chất lượng được giữ vững đến cuối.
          </p>
        </div>
      </section>

      {/* Detailed steps */}
      <div id="cac-giai-doan">
        {processSteps.map((step, index) => {
          const reverse = index % 2 === 1;
          const next = processSteps[index + 1];

          return (
            <section
              key={step.number}
              id={`buoc-${step.number}`}
              className={`scroll-mt-28 ${
                reverse ? "bg-mist/35" : "bg-transparent"
              }`}
            >
              <div className="shell grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-[5/4] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-foam">
                    <span className="rounded-full border border-foam/25 bg-ink/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] backdrop-blur-sm">
                      Giai đoạn {step.number}
                    </span>
                    {next ? (
                      <span className="hidden text-xs uppercase tracking-[0.16em] text-foam/60 sm:block">
                        Tiếp theo · {next.title}
                      </span>
                    ) : (
                      <span className="hidden text-xs uppercase tracking-[0.16em] text-foam/60 sm:block">
                        Hoàn tất hành trình
                      </span>
                    )}
                  </div>
                </div>

                <div className={reverse ? "lg:order-1" : undefined}>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl text-jade/25 md:text-6xl">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 max-w-16 bg-ink/15" />
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink/40">
                      Bước {index + 1}/{processSteps.length}
                    </p>
                  </div>
                  <h2 className="mt-4 font-display text-3xl md:text-5xl">
                    {step.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-ink/65 leading-relaxed md:text-lg">
                    {step.body}
                  </p>
                  {next ? (
                    <a
                      href={`#buoc-${next.number}`}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-jade transition hover:text-jade-deep"
                    >
                      Sang giai đoạn {next.title}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <Link
                      href="/lien-he"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-jade transition hover:text-jade-deep"
                    >
                      Bắt đầu với chúng tôi
                      <ArrowUpRight size={16} />
                    </Link>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Assurances */}
      <section className="bg-jade-deep text-foam">
        <div className="shell grid gap-12 py-16 md:grid-cols-[1fr_1.05fr] md:items-center md:py-20 lg:gap-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass">
              Cam kết vận hành
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">
              Bạn luôn biết công trình đang ở đâu.
            </h2>
            <p className="mt-5 max-w-md text-foam/65 leading-relaxed">
              Mọi thay đổi về thiết kế, chi phí hay tiến độ đều được trao đổi và
              xác nhận trước khi thực hiện — không phát sinh bất ngờ.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {processAssurances.map((item) => (
              <li
                key={item}
                className="rounded-[1.25rem] border border-foam/10 bg-foam/5 px-5 py-5 text-sm leading-relaxed text-foam/80"
              >
                <span className="mr-2 text-brass">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
