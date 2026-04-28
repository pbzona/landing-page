import Link from "next/link";

import { navigation, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-[color:var(--surface)]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-slate-900 uppercase"
        >
          <HarborMark />
          {site.shortName}
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Book a demo
        </Link>
        <details className="relative md:hidden">
          <summary className="list-none rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-900 shadow-sm marker:hidden">
            Menu
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.75rem)] w-64 rounded-[1.5rem] border border-white/70 bg-white/95 p-4 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.45)] backdrop-blur">
            <nav aria-label="Mobile" className="flex flex-col gap-2 text-sm text-slate-700">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/contact"
              className="mt-4 inline-flex w-full justify-center rounded-full bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Book a demo
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-[color:var(--surface)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 text-sm text-slate-600 lg:grid-cols-[1.2fr_repeat(3,0.8fr)] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-base font-semibold text-slate-950">
            <HarborMark />
            <span>{site.name}</span>
          </div>
          <p className="max-w-sm leading-7">
            A calm operations hub for teams that need clean plans, clear owners,
            and client updates that do not require another spreadsheet.
          </p>
        </div>
        <FooterColumn
          title="Pages"
          links={navigation.map((item) => ({ href: item.href, label: item.label }))}
        />
        <FooterColumn
          title="Company"
          links={[
            { href: "/about", label: "Our story" },
            { href: "/pricing", label: "Plans" },
            { href: "/contact", label: "Support" },
          ]}
        />
        <div className="space-y-3">
          <p className="font-medium text-slate-950">Contact</p>
          <p>{site.email}</p>
          <p>{site.phone}</p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}

function HarborMark() {
  return (
    <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <span className="absolute left-[9px] top-[9px] h-4 w-[5px] rounded-full bg-white" />
      <span className="absolute right-[9px] top-[9px] h-4 w-[5px] rounded-full bg-white/92" />
      <span className="absolute left-1/2 top-[15px] h-[5px] w-3 -translate-x-1/2 rounded-full bg-[rgb(120,167,255)]" />
    </span>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="space-y-3">
      <p className="font-medium text-slate-950">{title}</p>
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <Link key={link.href + link.label} href={link.href} className="transition hover:text-slate-950">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
