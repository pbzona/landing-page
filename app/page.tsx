import Link from "next/link";

import { featuredStats, testimonialHighlights } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-16 lg:px-8 lg:py-20">
      <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex rounded-full border border-slate-900/10 bg-white/80 px-4 py-2 text-sm text-slate-600 shadow-sm backdrop-blur">
            New in Harbor: weekly client briefings with one-click share links
          </div>
          <div className="space-y-6">
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Client operations, without the spreadsheet sprawl.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Harbor gives small agencies and service teams one place to plan
              work, collect approvals, and show progress without chasing status
              across docs, chat, and ad hoc trackers.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Book a demo
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-center text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-white"
            >
              See pricing
            </Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            {featuredStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_20px_60px_-32px_rgba(15,23,42,0.35)] backdrop-blur"
              >
                <dt className="text-sm text-slate-500">{stat.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-[2rem] border border-white/60 bg-slate-950 p-6 text-white shadow-[0_35px_100px_-45px_rgba(15,23,42,0.8)]">
          <div className="rounded-[1.6rem] border border-white/10 bg-white/6 p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  Monday overview
                </p>
                <p className="mt-2 text-xl font-medium">Westfield rebrand rollout</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-200">
                On track
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <DashboardCard
                title="This week"
                body="Finalize homepage copy, collect legal approval, and prep launch checklist."
              />
              <DashboardCard
                title="Client digest"
                body="Automatic summary scheduled for Friday at 3:00 PM with milestone screenshots."
              />
              <DashboardCard
                title="Capacity"
                body="Design is at 72% load. Strategy has room for two new discovery projects."
              />
              <DashboardCard
                title="Risks"
                body="Copy review is the last open dependency before handoff to QA."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <FeatureCard
          eyebrow="Planning"
          title="Shared timelines that stay readable"
          body="Keep milestones, owners, and due dates in one place so every project still makes sense a month later."
        />
        <FeatureCard
          eyebrow="Approvals"
          title="Fewer review loops and missing context"
          body="Collect decisions next to the work itself, with notes, timestamps, and a record your team can trust."
        />
        <FeatureCard
          eyebrow="Visibility"
          title="Client updates that take minutes"
          body="Turn internal progress into polished weekly briefings without rewriting the same status over and over."
        />
      </section>

      <section className="grid gap-8 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_25px_90px_-45px_rgba(15,23,42,0.3)] lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
            How it works
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Simple enough for a small team. Structured enough to scale.
          </h2>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Harbor was designed for teams that have outgrown duct-taped tools,
            but do not want the weight of enterprise project software.
          </p>
        </div>
        <div className="grid gap-4">
          <StepCard
            number="01"
            title="Bring projects into a shared workspace"
            body="Set up repeatable templates for launches, retainers, or campaign work so every engagement starts cleanly."
          />
          <StepCard
            number="02"
            title="Assign owners, dates, and review points"
            body="Make dependencies visible before they become blockers, and keep approval history close to the deliverable."
          />
          <StepCard
            number="03"
            title="Share progress without extra admin"
            body="Turn internal state into client-friendly snapshots, with clear next steps and fewer status meetings."
          />
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-900/8 bg-slate-950 p-8 text-white lg:p-10">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            What customers say
          </p>
          <blockquote className="mt-6 max-w-2xl text-2xl leading-10 tracking-tight text-slate-50">
            “{testimonialHighlights[0]?.quote}”
          </blockquote>
          <div className="mt-8 text-sm text-slate-300">
            <p className="font-medium text-white">{testimonialHighlights[0]?.name}</p>
            <p>
              {testimonialHighlights[0]?.role}, {testimonialHighlights[0]?.company}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {testimonialHighlights.slice(1).map((item) => (
              <div key={item.company} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
                  {item.company}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-200">“{item.quote}”</p>
                <p className="mt-4 text-sm font-medium text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-[2rem] border border-white/70 bg-white/80 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">FAQ</p>
          <FaqItem
            question="Who is Harbor for?"
            answer="Small agencies, consultancies, and service teams that need a clearer way to run client work."
          />
          <FaqItem
            question="Is this a CRM?"
            answer="No. Harbor is focused on delivery operations after the work is sold, not pipeline management."
          />
          <FaqItem
            question="Can clients access it?"
            answer="Yes. Teams can share polished, limited views for status, approvals, and milestone updates."
          />
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/75 px-8 py-12 text-center shadow-[0_24px_80px_-48px_rgba(15,23,42,0.28)] sm:px-12">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
          Ready to simplify delivery?
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Replace the patchwork. Keep the momentum.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Harbor helps small teams look more organized, move faster, and spend
          less time turning internal chaos into client-ready updates.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Talk to sales
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-white"
          >
            Learn more about Harbor
          </Link>
        </div>
      </section>
    </div>
  );
}

function DashboardCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
    </div>
  );
}

function FeatureCard({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_70px_-50px_rgba(15,23,42,0.45)]">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{body}</p>
    </div>
  );
}

function StepCard({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
      <div className="flex items-center gap-4">
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white uppercase">
          {number}
        </span>
        <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      </div>
      <p className="mt-4 text-base leading-7 text-slate-600">{body}</p>
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-base font-semibold text-slate-950">{question}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{answer}</p>
    </div>
  );
}
