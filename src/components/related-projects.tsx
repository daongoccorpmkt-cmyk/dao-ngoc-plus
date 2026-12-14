import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/site";

export function RelatedProjects({
  currentSlug,
  projects,
}: {
  currentSlug: string;
  projects: Project[];
}) {
  const related = projects.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (!related.length) return null;

  return (
    <section className="border-t border-ink/10 bg-mist/40 section-space">
      <div className="shell">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Tiếp tục khám phá</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Dự án liên quan
            </h2>
          </div>
          <Link
            href="/du-an"
            className="hidden text-sm text-jade underline-offset-4 hover:underline sm:inline"
          >
            Tất cả dự án ↗
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((project) => (
            <Link
              key={project.slug}
              href={`/du-an/${project.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem]"
            >
              <Image
                src={project.cover}
                alt={project.imageAlts?.[0] ?? project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-foam">
                <p className="text-[11px] uppercase tracking-[0.16em] text-foam/65">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-xl">{project.title}</h3>
                <p className="mt-1 text-sm text-foam/70">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
