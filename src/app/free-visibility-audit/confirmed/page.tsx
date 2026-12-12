import type { Metadata } from "next";
import { MetaPixel } from "@/components/funnel/MetaPixel";
import { FunnelFooter, FunnelHeader } from "@/components/funnel/FunnelChrome";
import { ConfirmedDetails } from "@/components/funnel/ConfirmedDetails";

export const metadata: Metadata = {
  title: "You're all set",
  robots: { index: false, follow: false },
};

// Fires NO conversion events: Lead and Schedule are reported once, at the
// moment the server confirms them. Refreshing this page reports nothing.
export default function ConfirmedPage() {
  return (
    <>
      <MetaPixel />
      <FunnelHeader />
      <main id="main" className="flex-1 bg-night pb-24 pt-28">
        <div className="container-page max-w-2xl">
          <ConfirmedDetails />
        </div>
      </main>
      <FunnelFooter />
    </>
  );
}
