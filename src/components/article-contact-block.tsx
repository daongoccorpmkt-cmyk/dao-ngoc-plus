import Link from "next/link";
import { site } from "@/data/site";

export function ArticleContactBlock() {
  const facebook = site.socials.find((item) => item.id === "facebook");

  return (
    <aside className="rounded-[1.25rem] border border-jade/20 bg-mist/50 px-5 py-6 text-[1.05rem] leading-relaxed text-ink/75 md:px-6">
      <h2 className="font-display text-xl text-ink md:text-2xl">
        Thông tin liên hệ {site.name}
      </h2>
      <p className="mt-3">
        {site.name} ({site.tagline}) nhận tư vấn thiết kế kiến trúc, nội thất
        và thi công trọn gói tại Đà Nẵng. Bạn có thể liên hệ qua các kênh sau:
      </p>
      <ul className="mt-4 space-y-2.5">
        <li>
          <span className="font-medium text-ink">Địa chỉ: </span>
          {site.address}
        </li>
        <li>
          <span className="font-medium text-ink">Điện thoại: </span>
          <a
            href={`tel:${site.phoneHref}`}
            className="text-jade underline-offset-4 hover:underline"
          >
            {site.phone}
          </a>
        </li>
        <li>
          <span className="font-medium text-ink">Email: </span>
          <a
            href={`mailto:${site.email}`}
            className="text-jade underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </li>
        <li>
          <span className="font-medium text-ink">Website: </span>
          <a
            href="https://daongocplus.vn/"
            className="text-jade underline-offset-4 hover:underline"
          >
            daongocplus.vn
          </a>
        </li>
        {facebook ? (
          <li>
            <span className="font-medium text-ink">Facebook: </span>
            <a
              href={facebook.href}
              className="text-jade underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {facebook.label}
            </a>
          </li>
        ) : null}
      </ul>
      <p className="mt-4 text-sm text-ink/55">
        Giờ làm việc: Thứ Hai – Thứ Bảy, 8:00 – 17:30. Ngoài giờ vui lòng nhắn
        email hoặc để lại thông tin tại trang liên hệ.
      </p>
      <Link
        href="/lien-he/"
        className="mt-5 inline-flex text-sm font-semibold text-jade underline-offset-4 hover:underline"
      >
        Gửi yêu cầu tư vấn công trình ↗
      </Link>
    </aside>
  );
}