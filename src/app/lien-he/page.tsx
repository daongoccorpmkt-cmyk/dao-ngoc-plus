import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/social-icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Liên hệ tư vấn thiết kế và xây dựng tại Đà Nẵng",
  description:
    "Liên hệ Đảo Ngọc Plus tại 422 Đường 2/9, Đà Nẵng để tư vấn thiết kế kiến trúc, nội thất hoặc thi công trọn gói.",
  alternates: { canonical: "/lien-he/" },
};

const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
} as const;

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[58svh] overflow-hidden pt-20 md:min-h-[66svh]">
        <Image
          src="/images/hero/hero-residence.png"
          alt="Liên hệ Đảo Ngọc Plus"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

        <div className="shell relative flex min-h-[calc(58svh-5rem)] flex-col justify-end pb-12 pt-28 text-foam md:min-h-[calc(66svh-5rem)] md:pb-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass/80" />
            <p className="eyebrow eyebrow-light">Liên hệ</p>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl">
            Bắt đầu một cuộc{" "}
            <em className="italic text-brass">trò chuyện.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foam/70 md:text-lg">
            Hãy kể về dự án của bạn. Đội ngũ {site.name} sẽ lắng nghe kỹ hơn
            trước khi đề xuất bất kỳ giải pháp nào.
          </p>
        </div>
      </section>

      {/* Contact + form */}
      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-20">
          <div>
            <p className="eyebrow">Kênh liên hệ</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Chúng tôi luôn sẵn sàng lắng nghe
            </h2>
            <p className="mt-4 max-w-md text-ink/65 leading-relaxed">
              Để lại thông tin ban đầu qua form, hoặc liên hệ trực tiếp qua điện
              thoại và email. Mọi trao đổi đều được phản hồi trong giờ làm việc.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`tel:${site.phoneHref}`}
                className="group flex items-start gap-4 rounded-[1.5rem] bg-mist/60 p-5 transition hover:bg-mist"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-jade text-foam transition group-hover:bg-jade-deep">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-ink/40">
                    Điện thoại
                  </span>
                  <span className="mt-1 block font-display text-xl text-ink group-hover:text-jade">
                    {site.phone}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-start gap-4 rounded-[1.5rem] bg-mist/60 p-5 transition hover:bg-mist"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-jade text-foam transition group-hover:bg-jade-deep">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-ink/40">
                    Email
                  </span>
                  <span className="mt-1 block break-all font-display text-xl text-ink group-hover:text-jade">
                    {site.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-[1.5rem] bg-mist/60 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-jade text-foam">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-ink/40">
                    Văn phòng
                  </p>
                  <p className="mt-1 font-display text-xl text-ink">
                    {site.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40">
                Mạng xã hội
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {site.socials.map((item) => {
                  const Icon = socialIcons[item.id];
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-foam text-ink/70 transition hover:border-jade hover:bg-jade hover:text-foam"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-ink/8 bg-foam p-6 shadow-[0_30px_80px_-48px_rgba(12,31,26,0.45)] md:p-9 lg:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-jade/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-brass/15 blur-3xl"
            />
            <div className="relative">
              <p className="text-[11px] uppercase tracking-[0.2em] text-jade">
                Form tư vấn
              </p>
              <h2 className="mt-3 font-display text-2xl md:text-3xl">
                Để lại thông tin ban đầu
              </h2>
              <p className="mt-2 text-sm text-ink/55">
                Điền vài dòng về nhu cầu của bạn — chúng tôi sẽ liên hệ lại sớm
                nhất có thể.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
