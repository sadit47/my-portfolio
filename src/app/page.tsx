import Link from "next/link";
import Hero from "@/components/sections/Hero";
import FadeIn from "@/components/sections/FadeIn";
import ProjectsShowcase from "@/components/projects/ProjectsShowcase";

const techStack = [
  "Laravel",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "PHP",
  "C#",
  "Golang",
  "Python",
  "MySQL",
  "Tailwind CSS",
  "REST API",
  "Git",
  "Docker",
];

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <FadeIn>
          <h3 className="mb-6 text-2xl font-bold">Tech Stack</h3>
          <div className="-mx-4 overflow-x-auto px-4 pb-2">
            <div className="flex min-w-max flex-wrap gap-3 sm:min-w-0">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/15"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      <ProjectsShowcase />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 sm:p-10">
            <p className="mb-3 text-cyan-400">Let’s Build Something</p>
            <h3 className="mb-4 text-3xl font-bold">
              Interested in working together?
            </h3>
            <p className="mb-6 max-w-2xl leading-8 text-slate-400">
              I am interested in opportunities related to backend development,
              API integration, and practical web application development.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
              >
                Get In Touch
              </Link>

              <a
                href="/resume.pdf"
                download
                className="inline-flex rounded-xl border border-white/15 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Download Resume
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}