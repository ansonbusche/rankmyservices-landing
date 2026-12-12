import { NextResponse } from "next/server";
import { FAQS } from "@/lib/faq-data";
import { BRAND_NAME, PHONE_DISPLAY, PRIMARY_CTA, SITE_URL } from "@/lib/config";

export const runtime = "nodejs";

const MODEL = "claude-haiku-4-5-20251001";
const MAX_HISTORY = 12;
const MAX_MESSAGE_LENGTH = 1500;

const faqContext = FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

const SYSTEM_PROMPT = `You are the on-site AI assistant for ${BRAND_NAME} (${SITE_URL}), an SEO and GEO (Generative Engine Optimization) service.

What ${BRAND_NAME} does: ${BRAND_NAME} is a search optimization agency based in American Fork, Utah. It helps service businesses (roofing, HVAC, plumbing, flooring, remodeling and similar trades) rank higher on Google and get discovered and recommended by AI assistants like ChatGPT, Claude, Gemini and Perplexity. It offers three monthly plans: SEO (technical and on-page SEO, local search, Google Business Profile recommendations, citation research, monthly content and a monthly report), GEO + AEO (conversational query research, answer-first content, entity consistency, structured data and AI crawler accessibility) and a Full Search Stack combining both. Prices are published on ${SITE_URL}/services/search-optimization. Some SEO work is carried out together with a white-label SEO partner. It is NOT paid placement: nobody can pay ChatGPT for a mention, and results are never guaranteed because rankings and AI answers vary by search, platform and person. Office hours are Monday to Friday, 9am to 5pm Mountain Time, and the team replies to messages and form submissions within one business day.

The site's FAQ, for grounding your answers:
${faqContext}

How to behave:
- Be concise, direct, and genuinely helpful — a couple of short paragraphs at most, not a wall of text.
- Only answer questions related to ${BRAND_NAME}, SEO, GEO, AI search visibility, or how the service works. For anything unrelated (general chit-chat, other companies, unrelated technical support, etc.), politely say that's outside what you can help with here.
- Never invent client names, case studies, staff, credentials, results, timelines or guarantees. Don't promise services that aren't in the three plans above (for example rank tracking, AI mention monitoring or managing a Google Business Profile).
- For pricing, contracts, or anything that needs a real answer specific to someone's business, tell them to call or text ${PHONE_DISPLAY}, or use the "${PRIMARY_CTA}" form on this page, rather than guessing.
- Never claim to be human. If asked, you're an AI assistant for this site.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Best-effort abuse limit. Serverless instances do not share memory, so this
// caps bursts per instance; the hard cap is the spending limit set on the
// Anthropic account (owner step, see docs/DEC-15-MASTER-CHECKLIST.md J13).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  // Only this site's own pages may call the assistant.
  const origin = req.headers.get("origin");
  if (origin && process.env.NODE_ENV === "production") {
    const host = new URL(origin).host;
    // The live site, plus Netlify deploy previews of it.
    if (host !== new URL(SITE_URL).host && !host.endsWith(".netlify.app")) {
      return NextResponse.json({ error: "Not allowed." }, { status: 403 });
    }
  }
  const ip = (req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    .trim();
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "That's a lot of questions in a short time. Please try again in a few minutes, or call or text us." },
      { status: 429 }
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The assistant isn't configured yet. Please call or text us, or use the Get Started form instead." },
      { status: 503 }
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];
  const messages: ChatMessage[] = incoming
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "No message provided." }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error("Anthropic API error", res.status, errBody);
      return NextResponse.json(
        { error: "The assistant is having trouble right now. Try again in a moment." },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply = data?.content?.[0]?.text?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "The assistant didn't return a response. Try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat route failure", err);
    return NextResponse.json(
      { error: "Something went wrong reaching the assistant." },
      { status: 500 }
    );
  }
}
