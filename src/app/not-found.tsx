import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center pt-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl md:text-5xl">
        Không tìm thấy trang.
      </h1>
      <p className="mt-4 max-w-md text-ink/65">
        Đường dẫn có thể đã thay đổi. Quay lại trang chủ để tiếp tục khám phá.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-jade px-5 py-3 text-sm text-foam hover:bg-jade-deep"
      >
        Về trang chủ
      </Link>
    </section>
  );
}
