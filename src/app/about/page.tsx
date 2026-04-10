import { profile } from "@/data/profile";

export const metadata = {
  title: "About | Sadit Portfolio",
  description: "Learn more about Sadit.",
};

const strengths = [
  "Backend development with a focus on maintainable structure",
  "REST API design and frontend-backend integration",
  "Database design and relational thinking",
  "Role-based access control and practical system design",
  "Clean project organization for scalability",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="mb-12">
        <p className="mb-3 text-cyan-400">About Me</p>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Get to Know Me
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
          {profile.intro}
        </p>
      </section>

      <section className="mb-8 rounded-2xl border border-white/10 bg-slate-900 p-6">
        <h2 className="mb-4 text-2xl font-bold">Who I Am</h2>
        <p className="leading-8 text-slate-400">{profile.about}</p>
      </section>

      <section className="mb-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">What I Focus On</h2>
          <div className="space-y-3 text-slate-400">
            <p>Full-stack Developer</p>
            <p>Backend systems</p>
            <p>API design</p>
            <p>Database structure</p>
            <p>Maintainable code organization</p>
            <p>Practical business solutions</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
          <h2 className="mb-4 text-2xl font-bold">Location</h2>
          <p className="leading-8 text-slate-400">{profile.location}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900 p-6">
        <h2 className="mb-4 text-2xl font-bold">Strengths</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((strength) => (
            <div
              key={strength}
              className="rounded-xl border border-white/10 bg-slate-950 p-4 text-slate-300"
            >
              {strength}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}