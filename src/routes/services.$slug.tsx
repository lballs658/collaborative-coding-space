import { createFileRoute, notFound } from "@tanstack/react-router";
import { MessageSquare, Phone } from "lucide-react";
import { MobileCta } from "@/components/mobile-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL, servicePages } from "@/lib/service-pages";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const page = servicePages.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData: page }) => {
    if (!page) return {};
    const url = `${SITE_URL}/services/${page.slug}`;
    return {
      meta: [
        { title: page.title },
        { name: "description", content: page.description },
        { property: "og:title", content: page.title },
        { property: "og:description", content: page.description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.name,
            description: page.description,
            url,
            provider: { "@id": `${SITE_URL}/#business` },
            areaServed: ["North Jersey", "Manhattan NY", "Brooklyn NY", "Staten Island NY"],
          }),
        },
      ],
    };
  },
  component: ServicePageView,
});

function ServicePageView() {
  const page = Route.useLoaderData();
  const others = servicePages.filter((p) => p.slug !== page.slug);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <SiteHeader />
      <main>
        <section className="gradient-hero pt-16">
          <div className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <a href="/" className="underline hover:text-foreground">
                Home
              </a>{" "}
              / {page.name}
            </nav>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="sms:+15513201730?&body=VIN:%0AYear/make/model:%0AService needed:%0AModule part number or notes:%0ALocation:"
                className="inline-flex items-center gap-2 rounded-full gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
              >
                <MessageSquare className="h-4 w-4" />
                Text the VIN
              </a>
              <a
                href="tel:+15513201730"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent"
              >
                <Phone className="h-4 w-4 text-primary" />
                Call 551-320-1730
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-4xl gap-5 px-5 py-12 sm:grid-cols-2">
          <ListCard title="Jobs we take on" items={page.jobs} />
          <ListCard title="What to send us" items={page.send} />
          <div className="rounded-xl border border-border bg-card p-6 sm:col-span-2">
            <h2 className="font-display text-xl font-semibold">Tools we use</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {page.tools.join(" · ")}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 sm:col-span-2">
            <h2 className="font-display text-xl font-semibold">Where we go</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Bergen, Hudson, Essex, Passaic, Union, and Morris counties in New Jersey, plus
              Manhattan, Brooklyn, and Staten Island. Monday to Saturday, 9 AM to 7 PM, by
              appointment. Support and price are confirmed before we travel.
            </p>
          </div>
        </div>

        <section className="mx-auto max-w-4xl px-5 pb-12">
          <h2 className="font-display text-2xl font-bold">Common questions</h2>
          <div className="mt-5 space-y-3">
            {page.faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-display text-base font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold">Other programming services</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <a
                  href={`/services/${p.slug}`}
                  className="block rounded-xl border border-border bg-card px-5 py-4 text-sm font-semibold hover:border-primary/50"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
      <MobileCta />
    </div>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
