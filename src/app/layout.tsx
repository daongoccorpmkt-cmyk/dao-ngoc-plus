import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { FloatingContact } from "@/components/floating-contact";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/data/site";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daongocplus.vn"),
  title: {
    default: `${site.name} — Thiết kế và xây dựng tại Đà Nẵng`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} — Thiết kế và xây dựng tại Đà Nẵng`,
    description: site.description,
    url: "https://daongocplus.vn/",
    siteName: site.name,
    locale: "vi_VN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${nunito.variable} font-sans`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            name: site.name,
            url: "https://daongocplus.vn/",
            telephone: "+84 901 956 222",
            email: site.email,
            image: "https://daongocplus.vn/images/hero/hero-residence.png",
            description: site.description,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address,
              addressLocality: "Đà Nẵng",
              addressCountry: "VN",
            },
            areaServed: "Đà Nẵng",
            sameAs: site.socials.map((item) => item.href),
          }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingContact />
      </body>
    </html>
  );
}
