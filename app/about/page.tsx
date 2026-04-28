import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why Harbor was created and the principles behind its calm, practical approach to client operations.",
};

const principles = [
  {
    title: "Clarity beats complexity",
    body: "Teams should be able to understand what is happening this week without opening five tools or joining another sync.",
  },
  {
    title: "Client visibility should be intentional",
    body: "External updates need polish and context, not raw internal task lists pasted into email threads.",
  },
  {
    title: "Ops software should earn its place",
    body: "Every workflow in Harbor is designed to reduce admin overhead, not create a new layer of it.",
  },
];

const team = [
  { name: "Nina Park", role: "Founder & CEO" },
  { name: "Owen Brooks", role: "Product Design" },
  { name: "Samira Ali", role: "Customer Success" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 lg:px-8 lg:py-20">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
            About Harbor
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Built for teams that deliver real work, not just status updates.
          </h1>
        </div>
        <p className="max-w-xl text-lg leading-8 text-slate-600">
          Harbor started with a simple observation: small client teams often do
          their best work in spite of their tooling. We wanted a calmer system
          that made planning, approvals, and communication feel deliberate.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_24px_80px_-52px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
            The story
          </p>
          <div className="mt-5 space-y-5 text-base leading-8 text-slate-600">
            <p>
              Our team came from agencies, production studios, and advisory
              teams where delivery was managed across spreadsheets, chat, docs,
              and memory. The tools were flexible, but the system was fragile.
            </p>
            <p>
              Harbor was imagined as the layer in between chaos and control: a
              place to set expectations, make ownership visible, and keep clients
              informed without turning every project into process theater.
            </p>
            <p>
              This demo site keeps things intentionally simple, but the product
              story is grounded in the problems real service teams deal with
              every week.
            </p>
          </div>
        </div>
        <div className="grid gap-4">
          <StatPanel value="2019" label="Started as an internal ops toolkit" />
          <StatPanel value="250+" label="Teams imagined to be using Harbor weekly" />
          <StatPanel value="3" label="Core principles guiding every feature" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
            Principles
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            What we optimize for
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {principles.map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-white/70 bg-white/80 p-8"
            >
              <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-900/8 bg-slate-950 p-8 text-white lg:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
          Small team, high standards
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {team.map((person) => (
            <div key={person.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                {person.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <p className="mt-4 text-lg font-semibold text-white">{person.name}</p>
              <p className="text-sm text-slate-300">{person.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatPanel({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8">
      <p className="text-4xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-3 text-base leading-7 text-slate-600">{label}</p>
    </div>
  );
}
