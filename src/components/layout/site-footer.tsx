import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-foam">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jade text-xs font-semibold tracking-[0.18em]">
              {site.mark}
            </span>
            <span className="flex flex-col leading-tight">
              <strong className="font-display text-lg">{site.name}</strong>
              <small className="text-[10px] uppercase tracking-[0.22em] text-foam/55">
                {site.tagline}
              </small>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-foam/70 leading-relaxed">
            {site.footerBlurb}
          </p>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.22em] text-foam/45">
            Khám phá
          </h2>
          <div className="mt-4 flex flex-col gap-2 text-sm text-foam/80">
            <Link href="/gioi-thieu" className="hover:text-foam">
              Giới thiệu
            </Link>
            <Link href="/dich-vu" className="hover:text-foam">
              Dịch vụ
            </Link>
            <Link href="/du-an" className="hover:text-foam">
              Dự án
            </Link>
            <Link href="/quy-trinh" className="hover:text-foam">
              Quy trình
            </Link>
            <Link href="/goc-dao-ngoc" className="hover:text-foam">
              Góc Đảo Ngọc
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.22em] text-foam/45">
            Liên hệ
          </h2>
          <div className="mt-4 flex flex-col gap-2 text-sm text-foam/80">
            <a href={`tel:${site.phoneHref}`} className="hover:text-foam">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-foam">
              {site.email}
            </a>
            <span>{site.address}</span>
          </div>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-foam/10 py-5 text-xs text-foam/45 sm:flex-row sm:justify-between">
        <span>{site.copyright}</span>
        <span>{site.footerNote}</span>
      </div>
    </footer>
  );
}
