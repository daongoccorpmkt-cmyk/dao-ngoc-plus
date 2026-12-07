import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type SiteLogoProps = {
  className?: string;
  /** Use a light logo treatment for dark backgrounds */
  variant?: "default" | "light";
  priority?: boolean;
};

export function SiteLogo({
  className,
  variant = "default",
  priority = false,
}: SiteLogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center", className)}
      aria-label={`${site.name} - Trang chủ`}
    >
      <Image
        src="/images/logo.png"
        alt={site.name}
        width={2224}
        height={996}
        priority={priority}
        className={cn(
          "h-8 w-auto max-w-full object-contain object-left md:h-10",
          variant === "light" && "brightness-0 invert"
        )}
      />
    </Link>
  );
}
