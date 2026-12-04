const items = [
  "Kiến trúc",
  "Nội thất",
  "Thi công trọn gói",
  "Cải tạo",
  "Đà Nẵng",
  "Thiết kế bền vững",
  "Giá trị tài sản",
];

export function HomeMarquee() {
  const line = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-foam">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {line.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.22em] text-foam/80"
          >
            {item}
            <span className="text-brass" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
