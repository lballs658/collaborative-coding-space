const services = [
  {
    title: "OEM programming & flashing",
    body: "Replacement setup, coding, configuration, software updates, and OEM workflows where supported.",
  },
  {
    title: "ECU / TCU cloning",
    body: "Original-to-replacement module cloning when the controller and target module are compatible.",
  },
  {
    title: "Aftermarket software & tuning",
    body: "Supported ECU and TCU software or calibration work, reviewed case by case.",
  },
  {
    title: "Immobilizer repair",
    body: "Immobilizer and security-system repair and reconfiguration for supported vehicles and brands.",
  },
  {
    title: "Coding & service functions",
    body: "Supported adaptations, relearns, coding, and electronic service procedures.",
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold">Services</h2>
          <p className="mt-3 text-lg font-medium">Computer-side work for most brands.</p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Support depends on the vehicle, module, software access, and job condition. Send the VIN
            and request first so availability and pricing can be confirmed before dispatch.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Volvo, Subaru, Nissan, and Honda:</strong>{" "}
            programming or tuning may be available for some cases.
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {services.map((s) => (
            <div key={s.title} className="py-5">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
