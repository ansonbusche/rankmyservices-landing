import { GoogleReviews } from "@/components/GoogleReviews";

/** Real Google reviews, shown near the top of the homepage. */
export function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-24 border-t border-night-soft bg-night py-20 sm:py-24">
      <div className="container-page">
        <GoogleReviews />
      </div>
    </section>
  );
}
