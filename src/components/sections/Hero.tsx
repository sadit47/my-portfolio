"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "@/components/sections/FadeIn";
import { profile } from "@/data/profile";

export default function Hero() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 500], [0, 100]);
  const contentY = useTransform(scrollY, [0, 500], [0, 40]);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_28%),linear-gradient(to_bottom,rgba(15,23,42,1),rgba(2,6,23,1))]" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
        <motion.div style={{ y: contentY }}>
          <FadeIn>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-300">
                Full-stack Developer Portfolio
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                Hi, I’m {profile.name}
              </h1>

              <h2 className="mt-4 text-xl font-semibold text-slate-300 sm:text-2xl md:text-3xl">
                {profile.role}
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                {profile.intro}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
                >
                  View Projects
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  Contact Me
                </Link>

                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-6 py-3 font-medium text-cyan-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/15"
                >
                  Download Resume
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.753-1.333-1.753-1.089-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.93 0-1.31.468-2.382 1.235-3.222-.123-.303-.536-1.527.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.649.242 2.873.119 3.176.77.84 1.233 1.912 1.233 3.222 0 4.61-2.807 5.623-5.48 5.921.43.37.823 1.103.823 2.222 0 1.606-.015 2.902-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.297 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <Mail size={18} />
                  Email
                </a>
              </div>
            </div>
          </FadeIn>
        </motion.div>

        <motion.div style={{ y: imageY }}>
          <FadeIn delay={0.08}>
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="absolute -inset-6 rounded-full bg-cyan-400/20 blur-3xl" />

              <div className="relative rounded-4xl border border-white/10 bg-slate-900/80 p-3 shadow-[0_20px_80px_rgba(2,6,23,0.55)] backdrop-blur">
                <div className="mb-4 flex items-center gap-2 px-2 pt-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-400/80" />
                </div>

                <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950">
                  <Image
                    src="/profile.jpg"
                    alt={`${profile.name} profile`}
                    width={360}
                    height={420}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </motion.div>
      </div>
    </section>
  );
}