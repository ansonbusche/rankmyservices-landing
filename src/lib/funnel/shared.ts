// Types and option lists shared by the funnel's client form and API routes.

export const INDUSTRIES = [
  "Roofing",
  "HVAC",
  "Plumbing",
  "Landscaping",
  "Pool installation",
  "Electrical",
  "General contracting",
  "Custom home building",
  "Remodeling",
  "Concrete",
  "Pest control",
  "Cleaning",
  "Other home service",
  "Other",
] as const;

export const ROLES = [
  "Owner or co-owner",
  "Business partner",
  "Marketing decision-maker",
  "Manager",
  "Other",
] as const;

export const GOALS = [
  "Generate more leads",
  "Improve Google visibility",
  "Improve AI search visibility",
  "Improve my website",
  "Understand how competitors are performing",
] as const;

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid_present",
  "landing_path",
  "referrer_host",
] as const;

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>;

export type LeadInput = {
  firstName: string;
  lastName: string;
  businessName: string;
  website: string; // "" when noWebsite
  noWebsite: boolean;
  industry: string;
  city: string;
  state: string;
  email: string;
  phone: string;
  role: string;
  goal: string; // optional
  consent: boolean; // agreed to be contacted about the audit
  attribution: Attribution;
  fbp?: string;
  fbc?: string;
  adOptOut?: boolean;
  botField?: string;
};

/** A lead is "qualified" for routing purposes when a decision-maker submits it. */
export function qualificationStatus(role: string) {
  return ["Owner or co-owner", "Business partner", "Marketing decision-maker"].includes(role)
    ? "qualified_decision_maker"
    : "needs_review";
}
