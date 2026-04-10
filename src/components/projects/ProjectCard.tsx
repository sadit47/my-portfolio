import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

const categoryMap: Record<Project["category"], string> = {
  fullstack: "Full Stack",
  backend: "Backend",
  learning: "Learning",
  management: "Management",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(34,211,238,0.12)]">
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_45%)]" />
      </div>

      <div className="relative h-56 w-full overflow-hidden bg-slate-950">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
            {categoryMap[project.category]}
          </span>

          {project.featured ? (
            <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-300">
              Highlight
            </span>
          ) : null}
        </div>
      </div>

      <div className="relative p-6">
        <h3 className="mb-3 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-300">
          {project.title}
        </h3>

        <p className="mb-5 line-clamp-3 leading-7 text-slate-400">
          {project.shortDescription}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-slate-950 px-3 py-1 text-sm text-slate-300 transition-colors duration-300 group-hover:border-cyan-400/20 group-hover:text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="font-medium text-cyan-400 transition hover:text-cyan-300"
          >
            View Details →
          </Link>

          <div className="flex gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                GitHub
              </a>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
              >
                Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}