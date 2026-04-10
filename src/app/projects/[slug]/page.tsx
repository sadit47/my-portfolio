import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import FadeIn from "@/components/sections/FadeIn";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Sadit Portfolio",
    };
  }

  return {
    title: `${project.title} | Sadit Portfolio`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mb-8">
        <div>
          <Link
            href="/projects"
            className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
          >
            ← Back to Projects
          </Link>
        </div>
      </FadeIn>

      <FadeIn className="mb-12">
        <section>
          <p className="mb-3 text-cyan-400">Project Detail</p>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            {project.shortDescription}
          </p>
        </section>
      </FadeIn>

      <FadeIn className="mb-12">
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
          <div className="relative h-72 w-full sm:h-96">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </section>
      </FadeIn>

      <section className="mb-12 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <FadeIn>
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">Overview</h2>
            <p className="leading-8 text-slate-400">{project.description}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <aside className="rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h2 className="mb-4 text-xl font-bold">Links</h2>
            <div className="flex flex-col gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 px-4 py-3 text-center font-medium text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  GitHub
                </a>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-cyan-500 px-4 py-3 text-center font-medium text-slate-950 transition hover:bg-cyan-400"
                >
                  Live Demo
                </a>
              ) : null}
            </div>
          </aside>
        </FadeIn>
      </section>

      <FadeIn className="mb-12">
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </FadeIn>

      <FadeIn className="mb-12">
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">Key Features</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="rounded-xl border border-white/10 bg-slate-950 p-4 text-slate-300"
              >
                {feature}
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-6 text-2xl font-bold">Challenges & Solutions</h2>
          <div className="space-y-6">
            {project.challenges.map((item, index) => (
              <div
                key={`${project.slug}-${index}`}
                className="rounded-xl border border-white/10 bg-slate-950 p-5"
              >
                <h3 className="mb-2 text-lg font-semibold text-white">
                  Problem {index + 1}
                </h3>
                <p className="mb-4 leading-7 text-slate-400">{item.problem}</p>

                <h4 className="mb-2 text-base font-semibold text-cyan-400">
                  Solution
                </h4>
                <p className="leading-7 text-slate-300">{item.solution}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>
    </main>
  );
}