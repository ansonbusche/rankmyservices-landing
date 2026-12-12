import { ADS_HOW_IT_WORKS, HOW_IT_WORKS } from "@/lib/process";
import { REPLY_PROMISE } from "@/lib/config";

/** Four-step "How it works" block for service and area pages. */
export function HowItWorks({ service, ads = false }: { service?: string; ads?: boolean }) {
  const steps = ads ? ADS_HOW_IT_WORKS : HOW_IT_WORKS;
  return (
    <section className="border-b border-border bg-paper-alt py-20 sm:py-24">
      <div className="container-page max-w-3xl">
        <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
          How it works
        </h2>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
          {ads
            ? `Every ${service} plan starts with a one-time setup and follows the same four steps.`
            : `${service ? `Every ${service} plan` : "Every plan"} follows the same four steps, from kickoff to the monthly report.`}
        </p>
        <ol className="mt-6 space-y-4">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="font-display flex size-9 shrink-0 items-center justify-center rounded-full bg-signal-dim text-[0.9rem] font-bold text-white"
              >
                {i + 1}
              </span>
              <span className="pt-1 text-[0.98rem] leading-relaxed text-ink">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.9rem] text-ink-soft">{REPLY_PROMISE}</p>
      </div>
    </section>
  );
}

/** A customer's question as the heading, answered in the first sentence. */
export function LeadQuestion({ q, a }: { q: string; a: string }) {
  return (
    <section className="border-b border-border bg-paper py-16 sm:py-20">
      <div className="container-page max-w-3xl">
        <h2 className="font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">{q}</h2>
        <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">{a}</p>
      </div>
    </section>
  );
}
