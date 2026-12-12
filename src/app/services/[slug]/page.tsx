import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServiceTabs } from "@/components/services/ServiceTabs";
import { SEOServices } from "@/components/SEOServices";
import { SEOvsGEO } from "@/components/SEOvsGEO";
import { SERVICES, getServiceBySlug } from "@/lib/servicesData";
import type { ServiceCategory } from "@/lib/servicesData";
import { pageMetadata } from "@/lib/seo";
import { HowItWorks, LeadQuestion } from "@/components/HowItWorks";
import { QaList } from "@/components/services/QaList";
import { faqPageNode } from "@/lib/qa";
import { serviceFaqs } from "@/lib/service-faqs";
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
  const path = `/services/${service.slug}`;
  const faqs = serviceFaqs(service.slug, service.tiers, service.pricingNote);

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
          ]),
          ...(faqs.length ? [faqPageNode(path, faqs)] : [])
        )}
      />
      <Navbar hub activeSlug={service.slug} />
      <main id="main" className="flex-1 pt-[72px]">
        <ServiceTabs activeSlug={service.slug} />
        <ServiceDetail service={service} />
        {service.slug === "seo" && (
          <>
            {/* Merged from the former /seo page (2026-12-11): the full SEO deliverables and how SEO relates to GEO. */}
            <SEOServices />
            <SEOvsGEO />
          </>
        )}
        {faqs.length > 0 && <LeadQuestion q={faqs[0].q} a={faqs[0].a} />}
        <HowItWorks service={service.label} ads={service.slug.endsWith("-ads")} />
        {faqs.length > 1 && (
          <section className="border-b border-border bg-paper py-20 sm:py-24">
            <div className="container-page">
              <h2 className="mb-10 max-w-2xl font-display text-[1.7rem] font-bold tracking-tight text-ink sm:text-[2.1rem]">
                More {service.label} questions, answered
              </h2>
              <QaList items={faqs.slice(1)} />
            </div>
          </section>
        )}
      </main>
      <BookingCTA />
      <Footer />
      <StickyMobileCta />
    </>
  );
}
