# Compliance review — ad + landing page (reviewed together)

Reviewer: Claude (automated pre-review). This is not legal advice, and it does not guarantee Meta approval.
Date: 2026-12-09. Scope: ad copy, both voiceover scripts, planned visuals, /free-visibility-audit, /free-visibility-audit/confirmed, qualification form, privacy policy.

## Prohibited claims check
| Claim type | Ad copy | VO A | VO B | Landing page | Result |
|---|---|---|---|---|---|
| Guaranteed rankings / #1 ChatGPT | none | none | none | Explicit "can't guarantee" FAQ + footer | PASS |
| Guaranteed revenue / leads / traffic | none | none | none | Explicitly disclaimed | PASS |
| AI-usage statistics | none | none | none | none | PASS |
| Testimonials / reviews / client logos | none | none | none | Omitted (no verified testimonials on file) | PASS |
| Fabricated audit results / scores | none | none | none | No scores shown | PASS |
| Fake search screenshots | — | Brief requires generic UI labeled "Illustration", no real business names | same | — | PASS (verify renders) |
| False scarcity / countdowns | none | none | none | none | PASS |
| Before/after results | none | none | none | none | PASS |
| "Competitors are stealing customers" | none | "Or is it recommending other companies?" — a question, no claim | "which businesses does it recommend?" — question | "competitors have simply done more…" — framed as one possible cause | PASS |
| Affiliation with Google/OpenAI/Meta | none implied | names used descriptively | same | Footer: "not affiliated with or endorsed by Google, OpenAI or Meta" | PASS |

## Meta Advertising Standards
- **Personal attributes:** "Utah business owners —" addresses an audience; it doesn't assert a protected attribute (race, health, finances, etc.). Business ownership isn't on Meta's personal-attributes list. Low risk.
- **Third-party brands:** "ChatGPT" and "Google" are referenced as products. No logos or trade dress. Low risk.
- **Special ad category:** None applies (B2B service, not credit/employment/housing/social issues). Copy avoids hiring, financing and housing language.
- **Landing-page consistency:** The ad promises a free audit; the page delivers a free audit request plus consultation. Headline matches. PASS.
- **Data collection:** The form collects name, business, website, industry, city/state, email, phone and role, with consent language and a link to the privacy policy. No sensitive categories.
- **Experience/functional:** No pop-ups or interstitials. Phone and email are visible. Privacy and terms links are in the footer.

## FTC
- **"Free":** The audit and consultation are free with no purchase required. The FAQ states pricing is only discussed if the prospect asks for help. **Owner must confirm nothing is ever charged for the audit.**
- **Substantiation:** No objective performance claims are made, so none need substantiating.
- **Endorsements (16 CFR 255 / 465):** None used.
- **"Free audit" deliverables:** Listed "where technically supported". The owner must be able to actually deliver each listed item (see open item 2).

## Privacy & communications
- Privacy policy updated (Meta Pixel + Conversions API disclosure, hashed identifiers, opt-out, Global Privacy Control honored).
- Pixel loads only on funnel pages. An opt-out link sits in the footer, and the Global Privacy Control signal is honored.
- No form answers are sent to Meta. Only hashed email/phone/name/city/state plus Meta cookies, IP and user agent (standard CAPI matching).
- Consent checkbox covers calls, texts and emails **about this request only**. It does not enroll anyone in marketing. "Reply STOP" wording is included. **If automated/marketing SMS is added later, a separate prior-express-written-consent flow is needed.**
- CAN-SPAM: if follow-up emails become marketing, include a physical postal address and an unsubscribe link.

## Open items (owner decisions)
1. **Placeholder TTS narration.** Decide whether to keep the generated voice or record or license one before launch.
2. **Deliverable feasibility.** The audit lists AI visibility, competitor analysis, conversion review and more. RankMaster V8's live capability gates are not verified in this repo (see checklist). Confirm the team can deliver each item manually if automation isn't live.
3. **Postal address.** The site lists no business address. Meta doesn't require one, but CAN-SPAM does for marketing email.
4. **Meta review outcome** is not guaranteed; plan ≈24 h before the schedule start.
