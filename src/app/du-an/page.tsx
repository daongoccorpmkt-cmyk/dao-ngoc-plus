import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import { projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Dự án",
  description:
    "Không gian mang dấu ấn riêng. Mỗi dự án là một câu trả lời khác nhau cho bối cảnh, con người và cách sống.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell pb-12">
          <p className="eyebrow">Dự án</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Không gian mang dấu ấn{" "}
            <em className="font-serif italic text-jade">riêng.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Mỗi dự án là một câu trả lời khác nhau cho bối cảnh, con người và
            cách sống.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="shell grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/du-an/${project.slug}`}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0
                  ? "aspect-[4/5] md:col-span-2 md:aspect-[21/9]"
                  : "aspect-[4/5]"
              }`}
            >
              <Image
                src={project.cover}
                alt={project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes={index === 0 ? "100vw" : "(max-width:768px) 100vw, 50vw"}
                priority={index < 2}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-foam md:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-foam/65">
                  {project.category}
                </p>
                <h2 className="mt-2 font-display text-2xl md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-foam/70">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
