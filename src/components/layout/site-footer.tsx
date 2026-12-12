import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/social-icons";
import { nav, site } from "@/data/site";

const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
} as const;

const explore = nav.filter((item) => item.href !== "/lien-he");

const services = [
  { href: "/dich-vu", label: "Thiết kế kiến trúc" },
  { href: "/dich-vu", label: "Thiết kế nội thất" },
  { href: "/dich-vu", label: "Thi công trọn gói" },
  { href: "/dich-vu", label: "Cải tạo công trình" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-foam">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-jade/20 blur-3xl" />
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-brass/15 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foam/20 to-transparent" />
      </div>

      <div className="shell relative">
        {/* Top CTA strip */}
        <div className="flex flex-col gap-6 border-b border-foam/10 py-12 md:flex-row md:items-end md:justify-between md:py-14">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brass">
              Bắt đầu dự án
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
              Sẵn sàng kiến tạo không gian của bạn?
            </h2>
            <p className="mt-3 text-foam/60">
              Từ khảo sát đến bàn giao — một đầu mối đồng hành cùng bạn tại Đà
              Nẵng.
            </p>
          </div>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 rounded-full bg-jade px-6 py-3.5 text-sm font-semibold text-foam transition hover:bg-jade-deep"
          >
            Trao đổi với chúng tôi
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Main columns */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr] lg:gap-10">
          <div>
            <SiteLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-foam/65">
              {site.footerBlurb}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-foam/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-foam/55">
                Kiến trúc
              </span>
              <span className="rounded-full border border-foam/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-foam/55">
                Nội thất
              </span>
              <span className="rounded-full border border-foam/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-foam/55">
                Thi công
              </span>
            </div>
            <div className="mt-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-foam/15 bg-foam/5 text-foam/80 transition hover:border-jade hover:bg-jade hover:text-foam"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
              Khám phá
            </h2>
            <div className="mt-5 flex flex-col gap-3">
              {explore.map((item) => {
                const external = "external" in item && item.external;
                const className =
                  "group inline-flex w-fit items-center gap-2 text-sm text-foam/75 transition hover:text-foam";
                const content = (
                  <>
                    <span className="h-px w-0 bg-jade transition-all group-hover:w-4" />
                    {item.label}
                  </>
                );

                if (external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Link key={item.href} href={item.href} className={className}>
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
              Dịch vụ
            </h2>
            <div className="mt-5 flex flex-col gap-3">
              {services.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group inline-flex w-fit items-center gap-2 text-sm text-foam/75 transition hover:text-foam"
                >
                  <span className="h-px w-0 bg-jade transition-all group-hover:w-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
              Liên hệ
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group flex items-start gap-3 text-sm text-foam/75 transition hover:text-foam"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foam/5 text-jade group-hover:bg-jade group-hover:text-foam">
                    <Phone size={15} />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-foam/40">
                      Điện thoại
                    </span>
                    <span className="mt-0.5 block font-medium text-foam">
                      {site.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-3 text-sm text-foam/75 transition hover:text-foam"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foam/5 text-jade group-hover:bg-jade group-hover:text-foam">
                    <Mail size={15} />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-foam/40">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all font-medium text-foam">
                      {site.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-foam/75">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foam/5 text-jade">
                  <MapPin size={15} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-foam/40">
                    Văn phòng
                  </span>
                  <span className="mt-0.5 block font-medium text-foam">
                    {site.address}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-foam/10 py-6 text-xs text-foam/45 sm:flex-row sm:items-center sm:justify-between">
          <span>{site.copyright}</span>
          <span className="sm:text-center">
            Designed by{" "}
            <a
              href="https://www.facebook.com/xe.cuteen/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foam/70 underline-offset-2 transition hover:text-foam hover:underline"
            >
              Sinh Doãn Lê
            </a>
          </span>
          <span className="sm:text-right">{site.footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
