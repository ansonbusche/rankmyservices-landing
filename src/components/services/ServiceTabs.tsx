import Link from "next/link";
import { SERVICE_NAV } from "@/lib/config";
import { cn } from "@/lib/utils";

const TAB_BASE =
  "shrink-0 rounded-full border px-4 py-2 font-display text-[0.92rem] font-bold tracking-tight transition-colors";
const TAB_ACTIVE = "border-signal-dim bg-signal-dim text-white";
const TAB_IDLE =
  "border-transparent text-cream-on-dark-soft hover:border-border-on-dark hover:text-cream-on-dark";

// Mobile fallback for the service pills that live inside the Navbar from lg up
// (see Navbar's `hub` mode). The full row will not fit in a 72px bar on a
// phone, so below lg it renders as a scrollable strip pinned under the bar.
//
// Each tab is a real link to its own route rather than in-page state, so every
// service stays independently rankable and shareable.
export function ServiceTabs({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav
      aria-label="Service categories"
      className="sticky top-[72px] z-40 border-b border-border-on-dark bg-night/95 backdrop-blur-md lg:hidden"
    >
      <div className="no-scrollbar container-page flex gap-2 overflow-x-auto py-3">
        {SERVICE_NAV.map((item) => {
          const active = (item.match as readonly string[]).includes(activeSlug ?? "");
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(TAB_BASE, active ? TAB_ACTIVE : TAB_IDLE)}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
