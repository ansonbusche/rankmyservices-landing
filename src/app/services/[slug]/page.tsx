import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServiceTabs } from "@/components/services/ServiceTabs";
import { SERVICES, getServiceBySlug } from "@/lib/servicesData";
import type { ServiceCategory } from "@/lib/servicesData";
import { pageMetadata } from "@/lib/seo";
import {
  JsonLd,
  breadcrumbSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";

function lowestPrice(service: ServiceCategory) {
  const prices = service.tiers.map((t) => Number(t.price.replace(/[^0-9.]/g, "")));
  return Math.min(...prices).toLocaleString("en-US");
}

/** e.g. "GEO Services: AI Search Visibility Plans from $985/mo" */
function serviceTitle(service: ServiceCategory) {
  const what: Record<string, string> = {
    geo: "GEO + AEO Services: AI Search",
    seo: "SEO Services: Local to National",
    "google-ads": "Google Ads Management Plans",
    "meta-ads": "Facebook & Instagram Ads Plans",
  };
  const base = what[service.slug] ?? `${service.name} ${service.accent}`;
  return `${base} from $${lowestPrice(service)}/mo`;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return pageMetadata({
    path: `/services/${service.slug}`,
    title: serviceTitle(service),
    description: service.metaDescription ?? service.description,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: `/services/${service.slug}`,
            name: serviceTitle(service),
            description: service.description,
          }),
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: `${service.name} ${service.accent}`, path: `/services/${service.slug}` },
          ])
        )}
      />
      <Navbar hub activeSlug={service.slug} />
      <main className="flex-1 pt-[72px]">
        <ServiceTabs activeSlug={service.slug} />
        <ServiceDetail service={service} />
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
