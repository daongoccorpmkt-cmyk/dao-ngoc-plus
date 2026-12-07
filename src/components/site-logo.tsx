import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type SiteLogoProps = {
  className?: string;
  /** Light treatment for dark backgrounds */
  variant?: "default" | "light";
  priority?: boolean;
};

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 116 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M58 6 L110 58 L58 110 L6 58 Z"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 48 L90 80 L58 104 L26 80 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="40" y="34" width="11" height="34" rx="1.5" fill="currentColor" />
      <rect x="54" y="22" width="13" height="46" rx="1.5" fill="currentColor" />
      <rect x="70" y="38" width="11" height="30" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export function SiteLogo({
  className,
  variant = "default",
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
      <LogoMark
        className={cn(
          "h-9 w-9 shrink-0 transition-transform duration-500 group-hover:scale-[1.03] md:h-10 md:w-10",
          light ? "text-foam" : "text-jade-deep"
        )}
      />

      <span
        className={cn(
          "hidden h-8 w-px shrink-0 sm:block md:h-9",
          light ? "bg-foam/35" : "bg-jade-deep/25"
        )}
        aria-hidden
      />

      <span className="flex min-w-0 flex-col leading-none">
        <strong
          className={cn(
            "font-display text-[15px] font-extrabold tracking-[0.04em] md:text-[17px]",
            light ? "text-foam" : "text-jade-deep"
          )}
        >
          DAO NGOC PLUS+
        </strong>
        <small
          className={cn(
            "mt-1.5 text-[9px] font-medium uppercase tracking-[0.28em] md:text-[10px] md:tracking-[0.32em]",
            light ? "text-foam/65" : "text-jade/80"
          )}
        >
          Design & Building
        </small>
      </span>
    </Link>
  );
}
