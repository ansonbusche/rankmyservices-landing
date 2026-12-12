// Google reviews shown on the website. Each one is quoted word for word from
// the public Google Business Profile (read 2026-12-11) under the reviewer's
// public display name. Decorative emoji are left out; nothing else is changed.
// No photos, job titles or business names are added. No review or rating
// markup is generated from these. One further review on the profile is not
// shown here at the owner's instruction (2026-12-11).
export const GOOGLE_RATING = { value: "5.0", count: 6, asOf: "December 11, 2026" } as const;

export const GOOGLE_REVIEWS = [
  {
    name: "Lori Deus",
    text: "I was so impressed with how quickly Rank My Services found and fixed the problem with my website. My site had me listed in the wrong country! They were great to work with and showed me exactly what Google could see in a way I could actually understand.\n\nMy visibility score went from 56 to 90+, and now I’m getting organic leads from people finding me on Google. That means I don’t have to spend as much money on marketing. I wish I’d done this sooner, and I highly recommend them!",
  },
  {
    name: "Brent Nye",
    text: "Rank My Services does great SEO and AI work. I’m impressed with their integrity and work ethic, things which are often lacking these days. Highly recommended!",
  },
  {
    name: "Alema Pilimai",
    text: "Great service, helped build up my business and find qualified clients",
  },
  {
    name: "Falcon Parker",
    text: "Very professional company. Executed exactly what I needed in a timely manner.",
  },
  {
    name: "Elise Mackintosh",
    text: "Always a positive interaction. Professional and Trustworthy.",
  },
] as const;
