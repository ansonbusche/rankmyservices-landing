"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides site-wide floating widgets on the paid-traffic funnel pages and the standalone pre-call video page. */
export function HideOnFunnel({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/free-visibility-audit") || pathname?.startsWith("/before-our-call")) return null;
  return <>{children}</>;
}
