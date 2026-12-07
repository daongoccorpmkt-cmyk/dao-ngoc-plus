import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type SiteLogoProps = {
  className?: string;
  /** Light treatment for dark backgrounds */
  variant?: "default" | "light";
  priority?: boolean;
};

export function SiteLogo({
  className,
  variant = "default",
  priority = false,
}: SiteLogoProps) {
  const light = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 md:gap-3.5",
        className
      )}
      aria-label={`${site.name} - Trang chủ`}
    >
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={788}
        height={950}
        priority={priority}
        aria-hidden
        className={cn(
          "h-9 w-auto shrink-0 bg-transparent object-contain transition-transform duration-500 group-hover:scale-[1.03] md:h-10",
          light && "brightness-0 invert"
        )}
      />

      <span
        className={cn(
          "hidden h-8 w-px shrink-0 sm:block md:h-9",
          light ? "bg-foam/35" : "bg-ink/20"
        )}
        aria-hidden
      />

      <span className="flex min-w-0 flex-col leading-none">
        <strong
          className={cn(
            "font-display text-[15px] font-extrabold tracking-[0.04em] md:text-[17px]",
            light ? "text-foam" : "text-ink"
          )}
        >
          DAO NGOC PLUS+
        </strong>
        <small
          className={cn(
            "mt-1.5 text-[9px] font-medium uppercase tracking-[0.28em] md:text-[10px] md:tracking-[0.32em]",
            light ? "text-foam/65" : "text-ink/55"
          )}
        >
          Design & Building
        </small>
      </span>
    </Link>
  );
}
