import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export type PolicySection = { id: string; title: string; body: ReactNode };

export const policyLink = "text-signal-dim underline underline-offset-2";

/** Shared layout for the legal pages: title, date, summary, contents list, numbered sections. */
export function PolicyPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: PolicySection[];
}) {
  return (
    <>
      <Navbar light ctaHref="/#book" />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">{title}</h1>
          <p className="mt-3 text-[0.9rem] text-ink-soft">Last updated: {updated}</p>
          <div className="mt-6 space-y-3 text-[1.02rem] leading-relaxed text-ink-soft">{intro}</div>

          <nav aria-label="On this page" className="mt-8 rounded-2xl border border-border bg-paper-alt p-5">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">On this page</p>
            <ol className="mt-3 grid gap-1.5 text-[0.92rem] sm:grid-cols-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink underline-offset-2 hover:underline">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 space-y-10 text-[1rem] leading-relaxed text-ink-soft">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="font-display text-[1.3rem] font-bold text-ink">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-3 space-y-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_strong]:text-ink">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
