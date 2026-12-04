import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { stats, values } from "@/data/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Kiến trúc bắt đầu từ sự thấu hiểu. Đội ngũ kiến trúc sư, kỹ sư và người làm nghề của Đảo Ngọc Plus.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-36">
        <div className="shell grid gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow">Giới thiệu</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
              Kiến trúc bắt đầu từ sự{" "}
              <em className="font-serif italic text-jade">thấu hiểu.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Chúng tôi là đội ngũ kiến trúc sư, kỹ sư và người làm nghề cùng
              chung niềm tin: không gian tốt có thể làm cuộc sống tốt hơn.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/hero/project-courtyard.png"
              alt="Không gian đại diện cho triết lý thiết kế Đảo Ngọc Plus"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist/50 section-space">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <h2 className="font-display text-3xl leading-tight md:text-4xl">
            Làm nghề bằng sự tử tế và trách nhiệm.
          </h2>
          <div className="space-y-5 text-ink/70 leading-relaxed">
            <p>
              Không chạy theo hình thức ngắn hạn, chúng tôi tìm lời giải vừa vặn
              cho con người, địa điểm và ngân sách.
            </p>
            <p>
              Mỗi quyết định thiết kế đều được kiểm chứng bằng công năng, kỹ
              thuật và khả năng thi công. Sự minh bạch được giữ xuyên suốt để
              khách hàng luôn hiểu công trình của mình đang đi đến đâu.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="shell">
          <p className="eyebrow">Giá trị cốt lõi</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl md:text-4xl">
            Điều định hướng mọi quyết định.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.number} className="border-t border-jade/30 pt-6">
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

          <dl className="mt-16 grid grid-cols-3 gap-4 rounded-2xl bg-ink px-6 py-10 text-foam md:px-12">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl text-brass md:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-[0.14em] text-foam/55">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
