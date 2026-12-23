import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContactBlock } from "@/components/article-contact-block";
import { ProjectGallery } from "@/components/project-gallery";
import { RelatedProjects } from "@/components/related-projects";
import { getProject, projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Dự án" };
  const title = project.seoTitle ?? project.title;
  const description = project.seoDescription ?? project.excerpt;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: project.cover,
          alt: project.imageAlts?.[0] ?? project.title,
        },
      ],
      type: "article",
      locale: "vi_VN",
    },
    alternates: {
      canonical: `/du-an/${project.slug}/`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative min-h-[78svh] overflow-hidden pt-20 md:min-h-[88svh]">
        <Image
          src={project.cover}
          alt={project.imageAlts?.[0] ?? project.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/70" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/70 to-transparent" />

        <div className="shell relative flex min-h-[calc(78svh-5rem)] flex-col justify-end pb-12 pt-24 text-foam md:min-h-[calc(88svh-5rem)] md:pb-16">
          <Link
            href="/du-an"
            className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-foam/25 bg-ink/25 px-4 py-2 text-sm text-foam/85 backdrop-blur-sm transition hover:bg-ink/40"
          >
            ← Tất cả dự án
          </Link>

          <p className="eyebrow eyebrow-light">{project.category}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-foam/15 px-4 py-2 text-sm backdrop-blur-sm">
              {project.location}
            </span>
            <span className="rounded-full bg-foam/15 px-4 py-2 text-sm backdrop-blur-sm">
              {project.year}
            </span>
            <span className="rounded-full bg-foam/15 px-4 py-2 text-sm backdrop-blur-sm">
              {project.gallery.length} ảnh
            </span>
          </div>
        </div>
      </section>

      {/* Story + specs */}
      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.5rem] border border-ink/10 bg-mist/50 p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-ink/45">
                Thông tin dự án
              </p>
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="text-xs text-ink/45">Hạng mục</dt>
                  <dd className="mt-1 font-medium">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink/45">Địa điểm</dt>
                  <dd className="mt-1 font-medium">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink/45">Năm thực hiện</dt>
                  <dd className="mt-1 font-medium">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink/45">Đơn vị</dt>
                  <dd className="mt-1 font-medium">Đảo Ngọc Plus</dd>
                </div>
              </dl>
              <Link
                href="/lien-he"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-jade px-5 py-3 text-sm font-semibold text-foam transition hover:bg-jade-deep"
              >
                Tư vấn dự án tương tự ↗
              </Link>
            </div>
          </aside>

          <div>
            <p className="font-display text-2xl leading-relaxed text-ink md:text-3xl md:leading-snug">
              {project.excerpt}
            </p>

            <div className="prose-project mt-10 space-y-6 border-t border-ink/10 pt-10 text-[1.05rem] leading-[1.85] text-ink/75">
              {project.body.map((paragraph, i) => {
                const isHeading = /^\d+\.\s/.test(paragraph);
                if (isHeading) {
                  const [title, ...rest] = paragraph.split(" — ");
                  return (
                    <div key={paragraph.slice(0, 48)} className="pt-2">
                      <h2 className="font-display text-xl text-ink md:text-2xl">
                        {title}
                      </h2>
                      {rest.length > 0 && (
                        <p className="mt-3">{rest.join(" — ")}</p>
                      )}
                    </div>
                  );
                }
                return (
                  <p
                    key={paragraph.slice(0, 48)}
                    className={i === 0 ? "text-ink/80" : undefined}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="mt-10 border-t border-ink/10 pt-10">
              <ArticleContactBlock />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-8 md:pb-12">
        <div className="shell">
          <ProjectGallery
            title={project.title}
            images={project.gallery}
            alts={project.imageAlts}
          />
        </div>
      </section>

      {/* Prev / next */}
      <section className="border-y border-ink/10">
        <div className="shell grid md:grid-cols-2">
          {prev ? (
            <Link
              href={`/du-an/${prev.slug}`}
              className="group flex flex-col gap-2 border-b border-ink/10 py-8 pr-6 transition hover:bg-mist/40 md:border-b-0 md:border-r md:py-10"
            >
              <span className="text-xs uppercase tracking-[0.16em] text-ink/45">
                ← Dự án trước
              </span>
              <span className="font-display text-xl transition group-hover:text-jade md:text-2xl">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}
          {next ? (
            <Link
              href={`/du-an/${next.slug}`}
              className="group flex flex-col gap-2 py-8 text-right md:items-end md:py-10 md:pl-6"
            >
              <span className="text-xs uppercase tracking-[0.16em] text-ink/45">
                Dự án tiếp →
              </span>
              <span className="font-display text-xl transition group-hover:text-jade md:text-2xl">
                {next.title}
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      <RelatedProjects currentSlug={project.slug} projects={projects} />
    </>
  );
}
