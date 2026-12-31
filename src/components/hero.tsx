const SMS_HREF =
  "sms:+15513201730?&body=VIN:%0AYear/make/model:%0AService needed:%0AModule part number or notes:%0ALocation:";

const checklist = [
  ["VIN", "So we can confirm the vehicle is supported"],
  ["Module and part number", "For the original and the replacement, if you have both"],
  ["Job needed", "Programming, coding, cloning, immobilizer, or tuning"],
  ["Location", "The shop or address where the vehicle is"],
];

export function Hero() {
  return (
    <section id="top" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl">
            Mobile module programming &amp; ECU tuning in NJ &amp; NYC
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            We come to your shop to program, code, clone, and tune vehicle modules. For repair shops,
            body shops, performance shops, dealers, and private clients with a defined job.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SMS_HREF}
              className="rounded-md bg-primary px-6 py-3.5 text-center text-base font-semibold text-white hover:bg-primary-dark"
            >
              Text your VIN
            </a>
            <a
              href="tel:+15513201730"
              className="rounded-md border border-white/40 px-6 py-3.5 text-center text-base font-semibold text-white hover:bg-white/10"
            >
              Call 551-320-1730
            </a>
          </div>
          <p className="mt-6 text-base text-white/80">
            Monday to Saturday, 9 AM to 7 PM. Mobile service only. NASTF-credentialed.
          </p>
        </div>

        <div className="border-t border-white/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <h2 className="text-xl font-semibold">What to send for a quote</h2>
          <dl className="mt-5 space-y-4">
            {checklist.map(([term, detail]) => (
              <div key={term}>
                <dt className="text-base font-semibold">{term}</dt>
                <dd className="text-base leading-relaxed text-white/75">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
