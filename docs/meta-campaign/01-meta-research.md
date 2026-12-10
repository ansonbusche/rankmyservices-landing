# 01: Meta Leads campaign research memo

**Researched:** 2026-12-09. **Campaign:** $100 lifetime, 5 days, Leads objective, Website conversion location, Utah only, Lead pixel event, aimed at owners of local home-service businesses.
**Method:** Official sources first (facebook.com/business, transparency.meta.com, developers.facebook.com, ftc.gov). Several Business Help Center pages could not be fetched, so a few points rely on secondary sources (mostly Jon Loomer). These are labelled. **UNVERIFIED** means confirm it in Ads Manager before launch.

---

## 1. Leads objective, budget, bidding, schedule

- **Advantage+ is on by default for Leads.** With it on, "Advantage+ audience, placements and campaign budget are also enabled." To keep it on: Advantage+ campaign budget stays on, at least one ad set uses Advantage+ audience (ages 18+, only custom-audience exclusions), and all placements are selected. If you narrow the settings too far, Advantage+ switches off. Any conversion location, Website included, works with it. Source: https://www.facebook.com/business/ads/meta-advantage-plus/leads
- **Performance goals (Website).** "Maximize number of conversions" (the Lead pixel event) is the standard one. Meta also promotes a "conversion leads" goal that uses CRM data sent through the Conversions API. Secondary sources say that goal needs a CAPI integration for new campaigns from April 2026. That goal does not fit a 5-day test, so ignore it. Exact goal labels for a Website location are **UNVERIFIED** (no Help Center page was fetched).
- **Bid strategies.** The current names are **Highest volume** (default), **Cost per result goal** and **Bid cap**. Developer reference: https://developers.facebook.com/docs/marketing-api/bidding/overview/bid-strategy. Use Highest volume. A cost goal on $100 would choke delivery.
- **Where the lifetime budget is set.** With Advantage+ campaign budget (formerly CBO), the budget is set at the **campaign** level and every ad set uses the same budget type (daily or lifetime). Without it, the budget is set per **ad set**. A lifetime budget is paced across the whole flight, and Meta does not charge more than it unless you change delivery settings. A daily budget can spend up to 25% over on a given day. Sources: https://developers.facebook.com/docs/marketing-api/bidding/guides/advantage-campaign-budget and https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/budgets
- **Minimum budgets.** Meta publishes no fixed table. Minimums depend on the account and the optimization goal and come from the `minimum_budgets` endpoint (https://developers.facebook.com/docs/marketing-api/reference/minimum-budget). Third-party figures such as $1/day for impressions, about $5/day for clicks, and higher for "low-frequency" conversion events are **UNVERIFIED**. $100 over 5 days ($20/day) should clear the floor for a Lead conversion goal in USD, but Ads Manager will warn you if it doesn't.
- **Campaign spending limit.** This is an optional hard cap at the campaign level, separate from the budget. It is redundant with a $100 lifetime budget. Help Center wording is **UNVERIFIED**.
- **Scheduling.** Lifetime budgets need a start and end date. Ad scheduling (dayparting) is available only with lifetime budgets. Daypart rules for Advantage+ campaigns are **UNVERIFIED**. With 5 days and very little data, don't use dayparting.

## 2. Advantage+ audience: controls vs suggestions

| Setting | Type | Notes |
|---|---|---|
| Location | **Control** (hard) | "Strict criteria where AI should not expand beyond." |
| Minimum age | **Control** | `age_min` can only be **18–25**. **25 is allowed as a control.** The maximum is fixed at 65+. |
| Language | **Control** | Set under "Show more options." |
| Excluded custom audiences | **Control** | Only custom audiences can be excluded. |
| Age range / max age, gender | Suggestion | Prioritized first, then expanded. |
| Detailed targeting, custom audiences, lookalikes | Suggestion | "Prioritizes audiences matching this profile before searching more widely." |

Sources: https://www.facebook.com/business/ads/meta-advantage-plus/audience and https://developers.facebook.com/docs/marketing-api/audiences/reference/targeting-expansion/advantage-audience/ ("Non-negotiable business constraints are not expanded").

- **Location caveat.** Advantage+ does not expand beyond the chosen location. But when you target a city or region, Ads Manager shows a separate checkbox, reportedly on by default, labelled roughly **"Reach more people likely to respond."** It adds people elsewhere in the *same country* who have shown interest in the place. **Untick it** so delivery stays in Utah, and select "People living in or recently in this location." Some off-target delivery (VPNs, stale location data) is normal. Source (secondary): https://www.jonloomer.com/meta-ads-reach-people-outside-of-the-targeted-location/. Exact label and default are **UNVERIFIED** in the current UI.
- **Getting a strict age of 25+ or strict detailed targeting.** Switch to "original audience options." That turns off Advantage+ audience, which also takes the campaign out of the Advantage+ leads setup. Even then, Advantage detailed targeting is effectively forced on for most conversion goals, so interests stay suggestions (secondary: https://www.jonloomer.com/meta-ads-targeting-2026/).

## 3. Targeting business owners

- Historically there were Behaviors > Digital activities > **"Facebook Page admins"** with business-page and vertical variants, a **"Small business owners"** behavior, Industries (for example **"Construction and extraction"**, "Installation and repair services"), job titles and employers. Current availability of each one is **UNVERIFIED**. Check them in Ads Manager's detailed-targeting search.
- **Removals.** In January 2022 Meta removed options tied to sensitive topics (health, race/ethnicity, political affiliation, religion, sexual orientation). Further rounds have consolidated low-use or overly granular options since 2024, including a batch flagged in Ads Manager for January 2026 (https://www.socialmediatoday.com/news/meta-removes-more-detailed-ad-targeting-options-facebook-instagram/757856/). Detailed-targeting *exclusions* were also removed (2024–25).
- **Practical point.** Under Advantage+ these options are suggestions only. The creative ("For Utah plumbers, HVAC, roofers…") does more of the qualifying than the targeting does.

## 4. Advertising Standards

- **Personal attributes.** Ads can't assert or imply attributes such as race, religion, age, health, sexual orientation, gender identity, disability, "vulnerable financial status" (for example "Are you bankrupt?"), criminal record, union membership or name. Banned examples include "Are you 18 years old?". *Occupation or "business owner" is not on the list*, so "Are you a business owner?" appears allowed (interpretation, not an explicit Meta statement). Safer copy is "For Utah home-service business owners…". Avoid anything that implies financial hardship, such as "Struggling to pay the bills?". https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/
- **Misleading claims / prohibited commercial practices.** No deceptive pricing, unauthorized endorsements or guaranteed returns. Don't promise "#1 on Google" or guaranteed rankings or leads. https://transparency.meta.com/policies/ad-standards/deceptive-content/prohibited-commercial-practices/
- **Third-party brands (ChatGPT, Google).** Referring to them as text, for example "show up in ChatGPT and Google answers," is generally fine. Don't use their logos or imply partnership or endorsement. Logos risk the IP policy: https://transparency.meta.com/policies/ad-standards/intellectual-property-infringement/third-party-infringement/. Rules on implied endorsement are **UNVERIFIED** in detail.
- **Data collection / lead forms.** Ads can't request private information. A Website conversion location avoids most Instant Form rules, but the landing page needs its own privacy policy explaining what is collected, why, and how to request deletion (https://developers.facebook.com/docs/development/terms-and-policies/privacy-policy/). The Lead Ads Terms ban sensitive questions without permission (secondary, **UNVERIFIED** wording).
- **Landing page and review.** Review covers the creative, the targeting **and the landing page**. It "is typically completed within 24 hours, although it may take longer," and ads can be re-reviewed after they go live. https://transparency.meta.com/policies/ad-standards/ad-review-process/. The landing page must work, match the ad's claims and offer, and must not be a bare form with no business identity (general practice).

## 5. Special ad categories

The current categories are **Housing, Employment, Financial products and services** (this replaced "Credit" on 2025-01-14) and **Social issues, elections or politics**. SEO/marketing services for home-service businesses fit none of them, so declare **"None."** Caution: don't frame the offer as "get more jobs/hiring" (employment), "financing" (financial) or anything aimed at homeowners (housing-adjacent wording). Source: https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category

## 6. Pixel + Conversions API

- **Standard events.** **Lead** means a signup is completed (optional `value` and `currency`). **Schedule** means an appointment is booked. Use Lead on the form's thank-you or submit, and Schedule if a calendar booking is completed. https://developers.facebook.com/docs/meta-pixel/reference
- **Dedup.** The browser `eventID` must equal the server `event_id`, **and** the browser event name must equal the server `event_name`. The window is 48 hours, and Meta generally keeps whichever event arrives first. The fallback method (`fbp`/`external_id`) is weaker. https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
- **Test events.** Send `test_event_code` on CAPI payloads and check Events Manager > Test events. Remove the code before going live (standard CAPI practice; the doc was not re-fetched).
- **Advanced matching / hashing.** SHA-256 after normalizing: `em` (trim, lowercase), `ph` (digits only, with country code, e.g. 1801…), `fn`, `ln`, `ct`, `st` ("ut"), `zp` (5 digits), `country` ("us"). Do **not** hash `client_ip_address`, `client_user_agent`, `fbc` or `fbp`. Hashing `external_id` is recommended. https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters
- **Sensitive data.** Under the Business Tools Terms, advertisers warrant that they send no health, financial or other sensitive data. Meta has enforced this with pixel restrictions since 2025. Don't put form values (email, phone, revenue answers) in URLs, query strings or custom parameters, because the pixel captures page URLs. Send PII only as hashed `user_data` through CAPI. Live terms text was not fetched (**UNVERIFIED** wording). Overview: https://www.facebook.com/legal/technology_terms
- **Dynamic URL parameters.** `{{campaign.id}}`, `{{adset.id}}`, `{{ad.id}}`, `{{campaign.name}}`, `{{adset.name}}` and `{{ad.name}}` are supported in URL tags. Name values are **snapshotted at first publish**, so renaming later doesn't update them. `{{placement}}` and `{{site_source_name}}` are widely used but were not confirmed in the doc that was fetched. https://developers.facebook.com/docs/instagram/ads-api/guides/url-tags-for-tracking

## 7. Taxes and fees

- Meta charges US sales tax only where a state taxes ad services. **Washington** has done so since 2025-10-01, based on billing address (https://dor.wa.gov/taxes-rates/retail-sales-tax/services-newly-subject-retail-sales-tax/advertising-services). No source shows Meta charging sales tax on ads billed to a **Utah** address today (**UNVERIFIED**, so check the first invoice).
- **Utah SB 287 targeted-advertising tax** is imposed on *platforms* (at least $1M Utah ad receipts, at least $100M worldwide, at least 50% of revenue from ads) at the state sales-tax rate (about 4.7–4.85%), effective **2027-01-01**. It does not apply to a December 2026 flight. Whether Meta will pass it through to advertisers is unknown. https://www.rsmus.com/insights/tax-alerts/2026/utah-enacts-targeted-advertising-tax
- No other Meta fees for self-serve ads were found. Card issuer fees are separate.

## 8. FTC and messaging law

- **Endorsements and testimonials (16 CFR 255, revised 2023).** Testimonials must reflect real experience. If a result isn't typical, disclose what customers generally achieve. Disclose material connections (pay, free service, relationships) clearly, not behind a link. Don't make claims through a testimonial that you couldn't substantiate yourself. https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- **Consumer Reviews and Testimonials Rule (16 CFR 465, 2024).** Bans fake or AI-generated reviews and testimonials, and suppressing reviews. Civil penalties apply. https://www.ftc.gov/legal-library/browse/federal-register-notices/16-cfr-part-465-trade-regulation-rule-use-consumer-reviews-testimonials-final-rule
- **Substantiation.** Claims "must be evidence-based." Numbers such as "3x more calls" need documentation. https://www.ftc.gov/business-guidance/advertising-marketing/advertising-marketing-basics
- **"Free" offers (16 CFR 251).** A "free audit" must be genuinely free, with any conditions disclosed clearly up front and no hidden purchase obligation (guide text not re-fetched).
- **CAN-SPAM.** Accurate headers, a non-deceptive subject line, identification as an ad, a physical postal address, and a working opt-out honored within 10 business days. Penalty up to $53,088 per email. https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- **TCPA (SMS and autodialed calls).** Marketing texts need **prior express written consent**: an unchecked-by-default checkbox, clear disclosure naming RankMyServices, and a statement that consent isn't a condition of purchase. Honor STOP. The FCC's "one-to-one consent" rule was **vacated** on 2025-01-24 (*IMC v. FCC*, 11th Cir.), so the status quo applies (https://www.mofo.com/resources/insights/250130-eleventh-circuit-vacates-fcc-s-tcpa-one-to-one-consent-rule). Utah also has its own telephone-solicitation law; check it (**UNVERIFIED**).

## 9. B2B lead quality (Meta and practitioner guidance)

- Meta recommends running Website and Instant Form campaigns together. It claims "60% lower cost per lead" (page footnote) and recommends the conversion-leads goal plus a CRM connected through CAPI for quality.
- On the website form, add 1–2 qualifying questions (trade, service area, monthly job volume) and require a business name or website. That filters out consumers.
- If Instant Forms are used later, choose **"Higher intent"** (adds a review screen and is mobile-feed only). Expect lower volume and better leads. Use conditional logic and keep custom questions short (max 15). Secondary: https://www.jonloomer.com/instant-forms/
- With about $100 the campaign gets only a handful of conversions and will not leave the learning phase (about 50 conversions a week is the heuristic). Treat it as a creative and message test and judge it on CPL plus manual lead quality.
