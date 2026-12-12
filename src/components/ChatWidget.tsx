"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { MessageCircle, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND_NAME } from "@/lib/config";
import { STICKY_REVEAL_Y } from "@/components/StickyMobileCta";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const GREETING: Message = {
  role: "assistant",
  content: `Hi! I'm the ${BRAND_NAME} assistant. Ask me anything about SEO, GEO, AI search visibility, or how this works.`,
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [trap, setTrap] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  // On phones the launcher waits until the visitor scrolls past the hero, so it
  // never sits on top of the hero's primary button.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > STICKY_REVEAL_Y);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard and screen-reader users: opening moves focus to the question box,
  // Escape closes the panel and puts focus back on the button that opened it.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      launcherRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading || trap) return;

    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong.");
      setMessages((cur) => [...cur, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI chat assistant" : "Open AI chat assistant"}
        aria-expanded={open}
        className={cn(
          "fixed bottom-20 right-5 z-[90] flex size-14 items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff6a3d,#d0401f)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_0_6px_rgba(255,75,46,0.14),0_14px_34px_-8px_rgba(255,77,46,0.8)] transition-transform hover:scale-105",
          !pastHero && !open && "max-md:hidden"
        )}
      >
        {open ? (
          <X className="size-6" />
        ) : (
          <span className="relative flex size-6 items-center justify-center" aria-hidden="true">
            <MessageCircle className="size-6" />
            <span className="absolute text-[8px] font-extrabold leading-none tracking-tight">
              AI
            </span>
          </span>
        )}
        {!open && (
          <span className="absolute inset-0 -z-10 animate-pulse-slow rounded-full bg-signal/50 blur-md" />
        )}
      </button>

      <div
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed bottom-36 right-5 z-[90] flex w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden glass-dark rounded-3xl bg-night/90 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
        style={{ height: "min(32rem, 70vh)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-border-on-dark px-5 py-4">
          <span className="flex size-2 rounded-full bg-good" />
          <p className="text-[0.92rem] font-semibold text-cream-on-dark">
            {BRAND_NAME} Assistant
          </p>
        </div>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
            >
              <p
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-snug",
                  m.role === "user"
                    ? "rounded-tr-sm bg-signal-dim text-white"
                    : "rounded-tl-sm bg-white/[0.06] text-cream-on-dark"
                )}
              >
                {m.content}
              </p>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <span className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white/[0.06] px-3.5 py-3">
                <span className="size-1.5 animate-bounce rounded-full bg-cream-on-dark-soft [animation-delay:0ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-cream-on-dark-soft [animation-delay:120ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-cream-on-dark-soft [animation-delay:240ms]" />
              </span>
            </div>
          )}
          {error && (
            <p className="rounded-xl border border-bad/40 bg-bad/10 px-3.5 py-2.5 text-[0.82rem] text-cream-on-dark">
              {error}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-border-on-dark">
          {/* Anti-spam trap: invisible to people and to screen readers; bots that fill it are ignored. */}
          <input
            type="text"
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
          <div className="flex items-center gap-2 p-3">
          <label htmlFor="chat-question" className="sr-only">
            Your question for the assistant
          </label>
          <input
            ref={inputRef}
            id="chat-question"
            name="chat_question"
            type="text"
            autoComplete="off"
            maxLength={600}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            className="w-full rounded-full border border-border-on-dark bg-white/[0.06] px-4 py-2.5 text-[0.88rem] text-cream-on-dark placeholder:text-cream-on-dark-soft/60 outline-none focus:border-signal"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-signal-dim text-white transition-colors hover:bg-ink disabled:opacity-40"
          >
            <Send className="size-4" />
          </button>
          </div>
          <p className="border-t border-border-on-dark px-4 py-2 text-[0.72rem] leading-snug text-cream-on-dark-soft">
          Your messages are sent to an AI provider (Anthropic) to write the answers, which can be wrong. Don&rsquo;t
          share personal details here. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-cream-on-dark">
            Privacy Policy
          </Link>
          .
        </p>
        </form>

      </div>
    </>
  );
}
