# RMS Meta campaign — build sheet (draft, NOT published)

Status: settings to enter in Ads Manager once the Page, ad account and Pixel exist.
Sources for each setting: `01-meta-research.md`.

## Identity
| Item | Value |
|---|---|
| Business portfolio | Rank My Services (ID 1184673607475709) |
| Facebook Page (ad identity) | **Rank My Services** (ID 61597209609625). Ads will read "Rank My Services · Sponsored" |
| Instagram | None exists. Ads can run on Instagram placements using the Facebook Page identity. |
| Ad account | **RankMyServices Ads** (ID 2700777277048562), USD, Mountain Time. Payment method: owner to add. |
| Dataset / Pixel | **RankMyServices Website** (ID 1174471494979220) |

## Campaign — `RMS | Utah | AI Visibility | Test 01`
| Setting | Value | Note |
|---|---|---|
| Buying type | Auction | |
| Objective | Leads | |
| Special ad category | None | Ad offers a B2B marketing audit; not credit, employment, housing, or social issues |
| Advantage+ campaign budget | On | Budget lives at campaign level |
| Budget | **Lifetime $100.00 USD** total | Not per ad / ad set |
| Bid strategy | Highest volume | No cost cap / bid cap |
| Campaign spending limit | $100.00 | Extra safety cap, if offered |
| A/B test | Off | 2 ads in one ad set instead |

## Ad set — `UT | Home Services | Website Leads`
| Setting | Value | Control or suggestion |
|---|---|---|
| Conversion location | Website | |
| Dataset / event | RankMyServices Website → **Lead** | Optimization event |
| Performance goal | Maximize number of conversions | |
| Attribution | Default (7-day click, 1-day view) | |
| Schedule | Start **Fri Dec 11 2026 06:00 MT**, end **Wed Dec 16 2026 06:00 MT** (5 days) | Starts after ≈24 h review. Adjust to the agreed launch time |
| Locations | **Utah, United States** | **Control** (hard) |
| Location type | "People living in or recently in this location" | Untick "reach people interested in this location" / out-of-region expansion if shown |
| Minimum age | **25** | **Control** (allowed range 18–25) |
| Age range / gender | 25–65+, all genders | Suggestion |
| Languages | Unrestricted | — |
| Detailed targeting | Audience *suggestions* (see below) | Suggestion only under Advantage+ |
| Custom audiences | None (no customer lists used) | — |
| Advantage+ placements | On | |
| Dynamic creative / multi-advertiser ads | Off / Off | Keep test clean |
| Automated rules | None | No budget-increase rules |

### Detailed-targeting suggestions — to verify in the live interface
Search terms to check. Add the ones that exist as **suggestions**, then record which existed in the final report:
Small business owners · Business Page admins / Facebook Page admins · Entrepreneurship · Self-employment · Job titles: Owner, Founder, President, CEO · Industries: Construction and extraction · Interests: Roofing, Plumbing, HVAC, Landscaping, General contractor, Electrical contractor, Home improvement.
Industry *interests* are not business-owner signals. Qualification happens in the copy ("Utah business owners") and on the form (role question).

## Ads (both in the ad set above)
Destination URL: `https://rankmyservices.io/free-visibility-audit`
URL parameters (Tracking → URL parameters):
```
utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}
```
Tracking: Website events → RankMyServices Website dataset.

| Ad name | Video (9:16 / 4:5) | CTA |
|---|---|---|
| `RMS | Hook A | AI Visibility` | creatives/rms-hookA-9x16.mp4 + rms-hookA-4x5.mp4 | Learn More |
| `RMS | Hook B | Competitor Visibility` | creatives/rms-hookB-9x16.mp4 + rms-hookB-4x5.mp4 | Learn More |

"Book Now" is available but overstates the first step, which is a form. **Learn More** recommended.

**Primary text (both ads)**
> Utah business owners — here's a quick experiment.
>
> Open ChatGPT and ask who the best company in your industry is near you.
>
> Does your business appear?
>
> At RankMyServices, we help local service-based businesses identify opportunities to improve their visibility across Google and AI-powered search.
>
> Get a free, personalized visibility audit and discover what could be holding your business back.

**Headline:** Does AI Recommend Your Business?
**Description:** Get Your Free Google & AI Visibility Audit

Turn **off** Advantage+ creative enhancements that rewrite text, add music, or generate variations (e.g. text improvements, "enhance CTA", AI-generated backgrounds), so the reviewed copy is what runs.

## Costs to disclose before launch
- Ad spend: $100.00 lifetime cap.
- Sales tax: none found for Utah-billed Meta ads at this time (UNVERIFIED — check the Billing page / first invoice). Utah's new digital-ad tax is charged to platforms and starts 2027-01-01.
- Card foreign-transaction fees: none expected (USD account).
- No software purchased. Netlify Forms free tier: 100 submissions/month (enough for this test).
