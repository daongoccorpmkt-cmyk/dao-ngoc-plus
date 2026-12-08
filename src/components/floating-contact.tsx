import { Phone } from "lucide-react";
import { FacebookIcon } from "@/components/social-icons";
import { site } from "@/data/site";

const facebook = site.socials.find((item) => item.id === "facebook");

export function FloatingContact() {
  return (
    <div className="fixed bottom-16 right-4 z-50 flex flex-col gap-3 sm:bottom-20 sm:right-6">
      {facebook ? (
        <a
          href={facebook.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn tin Facebook"
          className="floating-contact-btn floating-contact-btn--fb group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_10px_28px_rgba(24,119,242,0.35)] transition hover:brightness-110 sm:h-14 sm:w-14"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#1877F2]/30 [animation-duration:2.4s]" />
          <FacebookIcon className="relative h-5 w-5 sm:h-6 sm:w-6" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-foam opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
            Facebook
          </span>
        </a>
      ) : null}

      <a
        href={`tel:${site.phoneHref}`}
        aria-label={`Gọi ${site.phone}`}
        className="floating-contact-btn floating-contact-btn--call group relative flex h-12 w-12 items-center justify-center rounded-full bg-jade text-foam shadow-[0_10px_28px_rgba(27,107,84,0.4)] transition hover:bg-jade-deep sm:h-14 sm:w-14"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-jade/35 [animation-duration:2.2s]" />
        <Phone className="relative h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.25} />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-foam opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
          Gọi {site.phone}
        </span>
      </a>
    </div>
  );
}
