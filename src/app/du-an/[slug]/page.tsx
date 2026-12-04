import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
import { ProjectGallery } from "@/components/project-gallery";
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
  return {
    title: project.title,
    description: project.excerpt,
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

  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell">
          <Link
            href="/du-an"
            className="text-sm text-ink/55 transition hover:text-jade"
          >
            ← Tất cả dự án
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">{project.category}</p>
              <h1 className="mt-3 font-display text-4xl md:text-6xl">
                {project.title}
              </h1>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-ink/45">Địa điểm</dt>
                <dd className="mt-1 font-medium">{project.location}</dd>
              </div>
              <div>
                <dt className="text-ink/45">Năm thực hiện</dt>
                <dd className="mt-1 font-medium">{project.year}</dd>
              </div>
            </dl>
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <p className="text-xl leading-relaxed text-ink md:text-2xl">
            {project.excerpt}
          </p>
          <div className="space-y-5 text-ink/70 leading-relaxed">
            {project.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="shell">
          <ProjectGallery title={project.title} images={project.gallery} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
