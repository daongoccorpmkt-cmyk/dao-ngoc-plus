import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description:
    "Một đầu mối, một hành trình trọn vẹn — thiết kế kiến trúc, nội thất, thi công trọn gói và cải tạo công trình.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell pb-16">
          <p className="eyebrow">Dịch vụ</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
            Một đầu mối, một hành trình{" "}
            <em className="font-serif italic text-jade">trọn vẹn.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Từ ý tưởng ban đầu đến công trình hoàn thiện, mỗi giai đoạn đều được
            kiểm soát bằng một hệ tiêu chuẩn thống nhất.
          </p>
        </div>
      </section>

      <section className="pb-8">
        {services.map((service, index) => (
          <article
            key={service.slug}
            id={service.slug}
            className={`border-t border-ink/10 ${
              index % 2 === 0 ? "bg-transparent" : "bg-mist/40"
            }`}
          >
            <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <span className="font-display text-5xl text-jade/30">
                  {service.number}
                </span>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-ink/70 leading-relaxed">
                  {service.summary}
                </p>
                <ul className="mt-8 space-y-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-ink/75"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-jade" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      <ContactCta />
    </>
  );
}
