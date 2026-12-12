// Rank My Services' own client case studies (/case-studies/<slug>). Template from the
// Day 0 plan (section 18). A study is published ONLY when `approved` is true, and that
// requires saved client consent and evidence (see docs/campaign/evidence/). Until then it
// produces no page, no sitemap entry and no link. Never describe an unaccepted preview
// as a live client result. Partner results shown elsewhere on the site are separate
// (CaseStudyStrip) and carry their own disclosure.

export type ClientCaseStudy = {
  slug: string;
  approved: boolean;
  /** Where the signed or written client consent is stored (not published). */
  consentRecord: string;
  /** Client name as the client approved it, or a description if they prefer anonymity. */
  client: string;
  industry: string;
  location: string;
  /** e.g. "October 2026 to January 2027" */
  dateRange: string;
  title: string;
  description: string;
  startingPoint: string;
  objective: string;
  workDone: string[];
  /** Before/after audit results: same tool, same method, same version. */
  auditComparison?: { measure: string; before: string; after: string; method: string }[];
  /** Search Console / analytics results, only with client authorization. */
  measuredResults?: { metric: string; baseline: string; result: string; window: string }[];
  /** Real, approved quote only. */
  quote?: { text: string; name: string; role: string };
  limitations: string;
  nextSteps: string;
  updated: string;
};

export const CLIENT_CASE_STUDIES: ClientCaseStudy[] = [];

export const PUBLISHED_CASE_STUDIES = CLIENT_CASE_STUDIES.filter((c) => c.approved && c.consentRecord.trim() !== "");

export const caseStudyBySlug = (slug: string) => PUBLISHED_CASE_STUDIES.find((c) => c.slug === slug);
