import type { Metadata } from "next";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Harbor team for a demo, pricing questions, or support.",
};

const contactOptions = [
  {
    title: "Sales",
    body: "Talk through your workflow, team size, and whether Harbor is a good fit.",
    detail: site.email,
  },
  {
    title: "Support",
    body: "Get help with setup, migration planning, or demo environment questions.",
    detail: site.phone,
  },
  {
    title: "Location",
    body: "Harbor is remote-first, with core team hours across North American time zones.",
    detail: site.location,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-16 lg:px-8 lg:py-20">
      <section className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
            Contact
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Let’s talk about your delivery workflow.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Whether you want a quick demo or you are comparing tools, we can
            help you figure out if Harbor matches the way your team actually works.
          </p>
          <div className="grid gap-4 pt-4">
            {contactOptions.map((option) => (
              <div
                key={option.title}
                className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5"
              >
                <p className="text-base font-semibold text-slate-950">{option.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{option.body}</p>
                <p className="mt-3 text-sm font-medium text-slate-950">{option.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.28)] lg:p-10">
          <form className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First name" placeholder="Jordan" />
              <Field label="Last name" placeholder="Lee" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Work email" placeholder="jordan@studio.co" type="email" />
              <Field label="Company" placeholder="North Coast Studio" />
            </div>
            <Field label="Team size" placeholder="8-12 people" />
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              What are you trying to improve?
              <textarea
                rows={6}
                placeholder="We want a cleaner way to manage launch timelines, approvals, and weekly client communication."
                className="rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Send inquiry
              </button>
              <p className="text-sm text-slate-500">
                Demo form only. No backend is connected in this starter project.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
      />
    </label>
  );
}
