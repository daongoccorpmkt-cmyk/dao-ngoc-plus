import Link from "next/link";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-jade-deep text-foam">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-jade blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-brass/30 blur-3xl" />
      </div>
      <div className="shell relative grid gap-8 py-20 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="eyebrow eyebrow-light">Cùng bắt đầu</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight md:text-5xl">
            Bạn đang có một <em className="font-serif italic text-brass">ý tưởng?</em>
          </h2>
        </div>
        <div>
          <p className="text-foam/75 leading-relaxed">
            Hãy kể cho chúng tôi về mảnh đất, không gian hoặc công trình bạn đang
            ấp ủ.
          </p>
          <Link
            href="/lien-he"
            className="mt-6 inline-flex items-center gap-2 text-foam underline-offset-4 transition hover:underline"
          >
            Trao đổi cùng chúng tôi ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
