import type { ReactNode } from "react";

export function FoundationNote({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-3xl text-[0.84rem] leading-relaxed text-ink-soft">{children}</p>;
}
