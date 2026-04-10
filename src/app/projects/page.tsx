import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import FadeIn from "@/components/sections/FadeIn";

export const metadata = {
  title: "Projects | Sadit Portfolio",
  description: "Explore projects built by Sadit.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mb-12">
        <section>
          <p className="mb-3 text-cyan-400">Projects</p>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            My Work
          </h1>
          <p className="max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            These projects reflect my experience in backend development, API
            design, database planning, and building practical systems for real
            users.
          </p>
        </section>
      </FadeIn>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn key={project.slug} delay={index * 0.08}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </section>
    </main>
  );
}