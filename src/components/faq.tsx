import { faqs } from "@/lib/faqs";

export function Faq() {
  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <h2 className="text-3xl font-bold">Common questions</h2>
        <dl className="divide-y divide-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-lg font-semibold">{f.q}</dt>
              <dd className="mt-1.5 text-base leading-relaxed text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
