import { profile } from "@/data/profile";

export const metadata = {
  title: "Contact | Sadit Portfolio",
  description: "Contact Sadit for opportunities or collaboration.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="mb-12">
        <p className="mb-3 text-cyan-400">Contact</p>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Let’s Connect
        </h1>
        <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
          If you are interested in my work, feel free to reach out for
          opportunities, collaboration, or project discussions.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">Contact Information</h2>
          <div className="space-y-4 text-slate-400">
            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              <a
                href={`mailto:${profile.email}`}
                className="transition hover:text-cyan-400"
              >
                {profile.email}
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">GitHub:</span>{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-400"
              >
                {profile.github}
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Location:</span>{" "}
              {profile.location}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">Quick Note</h2>
          <p className="mb-6 leading-8 text-slate-400">
            I am interested in web development roles where I can contribute to
            backend systems, API development, and scalable application design.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            Send Email
          </a>
        </div>
      </section>
    </main>
  );
}