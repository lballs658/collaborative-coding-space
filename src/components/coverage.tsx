export function Coverage() {
  return (
    <section id="coverage" className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold">Where we work</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Mobile only. We come to your shop or location, and there is no public walk-in.
          </p>
        </div>
        <dl className="grid gap-8 text-base leading-relaxed sm:grid-cols-2">
          <div>
            <dt className="text-lg font-semibold">New Jersey</dt>
            <dd className="mt-1.5 text-muted-foreground">
              Bergen, Hudson, Essex, Passaic, Union, and Morris counties
            </dd>
          </div>
          <div>
            <dt className="text-lg font-semibold">New York City</dt>
            <dd className="mt-1.5 text-muted-foreground">Manhattan, Brooklyn, and Staten Island</dd>
          </div>
          <div>
            <dt className="text-lg font-semibold">Outside the area</dt>
            <dd className="mt-1.5 text-muted-foreground">
              We travel farther when costs are covered. Quoted up front.
            </dd>
          </div>
          <div>
            <dt className="text-lg font-semibold">Who we serve</dt>
            <dd className="mt-1.5 text-muted-foreground">
              Repair, body, and performance shops, dealers, and qualified private clients with a
              defined request. We are not a general mobile mechanic.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
