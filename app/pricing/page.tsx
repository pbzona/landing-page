import type { Metadata } from "next";
import Link from "next/link";

import { pricingPlans } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Harbor pricing plans for teams that want a cleaner way to manage client delivery.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-16 lg:px-8 lg:py-20">
      <section className="space-y-5 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
          Pricing
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Straightforward plans for modern client teams.
        </h1>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-600">
          Start small, standardize your delivery process, and grow into a more
          reliable operating rhythm without buying a heavyweight enterprise suite.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan, index) => (
          <article
            key={plan.name}
            className={[
              "rounded-[2rem] border p-8 shadow-[0_22px_70px_-50px_rgba(15,23,42,0.35)]",
              index === 1
                ? "border-slate-950 bg-slate-950 text-white"
                : "border-white/70 bg-white/80 text-slate-900",
            ].join(" ")}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{plan.name}</h2>
                <p
                  className={[
                    "mt-3 text-base leading-7",
                    index === 1 ? "text-slate-300" : "text-slate-600",
                  ].join(" ")}
                >
                  {plan.description}
                </p>
              </div>
              {index === 1 ? (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                  Popular
                </span>
              ) : null}
            </div>
            <p className="mt-8 text-5xl font-semibold tracking-tight">{plan.price}</p>
            <p
              className={[
                "mt-2 text-sm",
                index === 1 ? "text-slate-300" : "text-slate-500",
              ].join(" ")}
            >
              {plan.price === "Custom" ? "Tailored to your team" : "per workspace / month"}
            </p>
            <ul className="mt-8 space-y-3 text-sm leading-7">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span className={index === 1 ? "text-emerald-300" : "text-emerald-600"}>+</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={[
                "mt-8 inline-flex rounded-full px-5 py-3 text-sm font-medium transition",
                index === 1
                  ? "bg-white text-slate-950 hover:bg-slate-200"
                  : "bg-slate-950 text-white hover:bg-slate-800",
              ].join(" ")}
            >
              {plan.price === "Custom" ? "Talk to sales" : "Start with this plan"}
            </Link>
          </article>
        ))}
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-8 text-center lg:p-10">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Every plan includes the Harbor fundamentals
        </h2>
        <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
          <IncludedCard title="Reusable templates" body="Standardize common project types so new work starts clean and consistent." />
          <IncludedCard title="Client-friendly status views" body="Share progress externally without exposing messy internal task boards." />
          <IncludedCard title="Fast onboarding" body="Set up your workspace in an afternoon, not after a long implementation cycle." />
        </div>
      </section>
    </div>
  );
}

function IncludedCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
    </div>
  );
}
