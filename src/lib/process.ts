// How an engagement runs, in four steps. Same facts as the homepage
// "What working with us looks like" section (src/components/Process.tsx);
// keep the two in step.
export const HOW_IT_WORKS = [
  "A short kickoff call, then you give us the website access we need.",
  "We map the searches and AI questions your customers use, and record where you stand today.",
  "Each month we add or improve content, structured data and business information.",
  "Each month ends with a plain-English report. If you want to talk it through, we set up a call.",
] as const;

// Paid advertising runs differently: a one-time setup, then weekly
// optimization and a monthly report (the plan features in servicesData.ts).
export const ADS_HOW_IT_WORKS = [
  "A short kickoff call, then you give us access to your ad account and website.",
  "We set up your campaigns, ad copy and conversion tracking.",
  "We optimize the campaigns every week.",
  "Each month you get a report on what ran and what it produced.",
] as const;
