import { ArrowUpRight, Star } from "lucide-react";
import { GBP_URL } from "@/lib/config";
import { GOOGLE_RATING, GOOGLE_REVIEWS } from "@/lib/reviews";

/** Real Google reviews, quoted in full, with a link to the profile they came from. */
export function GoogleReviews() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[1.9rem] font-bold leading-[1.08] tracking-tight text-cream-on-dark sm:text-[2.4rem]">
            What clients say on Google
          </h2>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-[0.95rem] text-cream-on-dark-soft">
            <span className="flex" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-4 fill-signal text-signal" />
              ))}
            </span>
            <span>
              Rated {GOOGLE_RATING.value} out of 5 from {GOOGLE_RATING.count} Google reviews, as of {GOOGLE_RATING.asOf}.
            </span>
          </p>
        </div>
        <a
          href={GBP_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-border-on-dark px-5 py-2.5 text-[0.9rem] font-semibold text-cream-on-dark hover:border-cream-on-dark-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          Read every review on Google <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {GOOGLE_REVIEWS.map((r, i) => (
          <li
            key={r.name}
            className={`flex flex-col rounded-2xl glass-dark p-6 ${i === 0 ? "md:col-span-2 lg:row-span-2" : ""}`}
          >
            <span className="flex" role="img" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} aria-hidden="true" className="size-4 fill-signal text-signal" />
              ))}
            </span>
            <blockquote className="mt-4 flex-1 whitespace-pre-line text-[0.98rem] leading-relaxed text-cream-on-dark">
              {r.text}
            </blockquote>
            <p className="mt-5 text-[0.88rem] font-semibold text-cream-on-dark">
              {r.name}
              <span className="font-normal text-cream-on-dark-soft"> &middot; Google review</span>
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-5 max-w-3xl text-[0.8rem] leading-relaxed text-cream-on-dark-soft">
        Five of the six reviews on our Google Business Profile are shown here, each quoted in full. They reflect
        each reviewer&rsquo;s own experience. Results vary by business and market, and no outcome is typical or guaranteed.
      </p>
    </div>
  );
}
