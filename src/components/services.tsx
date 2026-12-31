import { ArrowRight, CarFront, Copy, Cpu, Gauge, Info, ShieldCheck } from "lucide-react";
import { servicePages } from "@/lib/service-pages";

const icons = [Copy, Cpu, ShieldCheck, Gauge, CarFront, CarFront];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="grid gap-9 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div className="max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Services</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            ECU and module programming, at your shop.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Support depends on the vehicle, module, software access, and job condition. Send the VIN
            and request first so availability and pricing can be confirmed before dispatch.
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/35 bg-primary/10 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-foreground/90">
              <strong>Buying a used module?</strong> Send the part number first and we will check it
              against the car.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {servicePages.map((s, i) => {
            const Icon = icons[i];
            return (
              <a
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-base font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.cardBody}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Details <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
