import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Bắt đầu một cuộc trò chuyện. Hãy kể về dự án của bạn với Đảo Ngọc Plus.",
};

export default function ContactPage() {
  return (
    <section className="pt-28 md:pt-36">
      <div className="shell grid gap-12 pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow">Liên hệ</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Bắt đầu một cuộc{" "}
            <em className="font-serif italic text-jade">trò chuyện.</em>
          </h1>
          <p className="mt-5 text-ink/70 leading-relaxed">
            Hãy kể về dự án của bạn. Để lại thông tin ban đầu. Đội ngũ của chúng
            tôi sẽ liên hệ để lắng nghe kỹ hơn trước khi đề xuất bất kỳ giải pháp
            nào.
          </p>

          <dl className="mt-10 space-y-6 border-t border-ink/10 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Điện thoại
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="text-lg text-jade hover:underline"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.email}`}
                  className="text-lg text-jade hover:underline"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Văn phòng
              </dt>
              <dd className="mt-2 text-lg">{site.address}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl bg-mist/60 p-6 md:p-10">
          <h2 className="font-display text-2xl">Để lại thông tin ban đầu.</h2>
          <p className="mt-2 text-sm text-ink/60">
            Điền form bên dưới — bản demo ghi nhận yêu cầu trên trình duyệt.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
