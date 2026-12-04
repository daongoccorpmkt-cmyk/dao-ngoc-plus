import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { processAssurances, processSteps } from "@/data/site";

export const metadata: Metadata = {
  title: "Quy trình",
  description:
    "Rõ ràng trong từng bước, an tâm suốt hành trình — quy trình minh bạch của Đảo Ngọc Plus.",
};

export default function ProcessPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell pb-16">
          <p className="eyebrow">Quy trình</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
            Rõ ràng trong từng bước, an tâm suốt{" "}
            <em className="font-serif italic text-jade">hành trình.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Một quy trình minh bạch giúp kiểm soát chất lượng, tiến độ và ngân
            sách ngay từ đầu.
          </p>
        </div>
      </section>

      <section className="pb-8">
        <div className="shell space-y-6">
          {processSteps.map((step, index) => (
            <article
              key={step.number}
              className="grid overflow-hidden rounded-2xl bg-mist/50 lg:grid-cols-[1fr_1.1fr]"
            >
              <div className="relative min-h-[240px] lg:min-h-[320px]">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs uppercase tracking-[0.2em] text-jade">
                  Giai đoạn {step.number}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl">
                  {step.title}
                </h2>
                <p className="mt-4 text-ink/70 leading-relaxed">{step.body}</p>
                {index < processSteps.length - 1 && (
                  <p className="mt-8 text-sm text-ink/40">Tiếp theo ↓</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="shell grid gap-10 rounded-3xl bg-ink px-8 py-12 text-foam md:grid-cols-2 md:px-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">
              Bạn luôn biết công trình đang ở đâu.
            </h2>
            <p className="mt-4 text-foam/65 leading-relaxed">
              Mọi thay đổi về thiết kế, chi phí hay tiến độ đều được trao đổi và
              xác nhận trước khi thực hiện.
            </p>
          </div>
          <ul className="space-y-4 self-center">
            {processAssurances.map((item) => (
              <li key={item} className="flex items-start gap-3 text-foam/85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
