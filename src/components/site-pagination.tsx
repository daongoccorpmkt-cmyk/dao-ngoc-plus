import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function pageHref(basePath: string, page: number) {
  const root = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  return page <= 1 ? `${root}/` : `${root}/trang/${page}/`;
}

export function SitePagination({
  page,
  totalPages,
  basePath,
  label = "Phân trang",
}: {
  page: number;
  totalPages: number;
  basePath: string;
  label?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label={label}
      className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-ink/10 pt-8 sm:flex-row"
    >
      <p className="text-sm text-ink/50">
        Trang{" "}
        <span className="font-medium text-ink">
          {String(page).padStart(2, "0")}
        </span>{" "}
        / {String(totalPages).padStart(2, "0")}
      </p>

      <div className="flex items-center gap-2">
        <Link
          href={pageHref(basePath, page - 1)}
          aria-disabled={page <= 1}
          tabIndex={page <= 1 ? -1 : undefined}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 transition",
            page <= 1
              ? "pointer-events-none text-ink/25"
              : "text-ink hover:border-jade hover:text-jade",
          )}
          aria-label="Trang trước"
        >
          <ChevronLeft size={18} />
        </Link>

        <div className="flex items-center gap-1.5">
          {pages.map((n) => (
            <Link
              key={n}
              href={pageHref(basePath, n)}
              aria-current={n === page ? "page" : undefined}
              className={cn(
                "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm transition",
                n === page
                  ? "bg-jade font-semibold text-foam"
                  : "text-ink/60 hover:bg-mist hover:text-jade",
              )}
            >
              {n}
            </Link>
          ))}
        </div>

        <Link
          href={pageHref(basePath, page + 1)}
          aria-disabled={page >= totalPages}
          tabIndex={page >= totalPages ? -1 : undefined}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 transition",
            page >= totalPages
              ? "pointer-events-none text-ink/25"
              : "text-ink hover:border-jade hover:text-jade",
          )}
          aria-label="Trang sau"
        >
          <ChevronRight size={18} />
        </Link>
      </div>
    </nav>
  );
}
