"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import FadeIn from "@/components/sections/FadeIn";
import { ProjectCategory } from "@/types/project";

type FilterKey = "all" | "featured" | ProjectCategory;

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "featured", label: "Highlight" },
  { key: "management", label: "Management" },
  { key: "learning", label: "Learning" },
  { key: "backend", label: "Backend" },
  { key: "fullstack", label: "Full Stack" },
];

export default function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "featured") {
      return projects.filter((project) => project.featured);
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-cyan-400">Featured Work</p>
            <h3 className="text-2xl font-bold">Selected Projects</h3>
            <p className="mt-3 max-w-2xl text-slate-400">
              Explore my projects by category and see highlighted work first.
            </p>
          </div>
        </div>
      </FadeIn>

      <FadeIn className="mb-8">
        <div className="-mx-4 overflow-x-auto px-4 pb-2">
          <div className="flex min-w-max gap-3">
            {filters.map((filter) => {
              const active = activeFilter === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      : "border-white/10 bg-slate-900 text-slate-300 hover:border-cyan-400/20 hover:text-cyan-300"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </FadeIn>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}