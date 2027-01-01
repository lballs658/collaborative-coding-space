const groups = [
  {
    title: "Tuning tools",
    rows: [
      ["Master tools", "AutoTuner, MAGICMOTORSPORT FLEX, Alientech KESS3"],
      ["Also used", "HP Tuners, BitBox, PCMflash"],
    ],
  },
  {
    title: "Factory software",
    rows: [
      ["Ford", "FDRS, FJDS, IDS"],
      ["General Motors", "Techline Connect (SPS2, GDS2), Tech2Win"],
      ["FCA / Stellantis", "wiTECH 2.0, CDA 6"],
      ["BMW / MINI", "ISTA, INPA, E-Sys, WinKFP"],
      ["Volkswagen / Audi", "ODIS"],
      ["Porsche", "Porsche Virtual Tester (VT4G)"],
      ["Jaguar / Land Rover", "TOPIx Cloud, SDD"],
      ["Toyota / Lexus", "GTS+, Techstream"],
      ["Honda / Acura", "i-HDS"],
      ["Nissan / Infiniti", "CONSULT-III plus, CONSULT 4"],
      ["Mazda", "MDARS, IDS"],
    ],
  },
];

export function Tools() {
  return (
    <section id="tools" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="text-3xl font-bold">Tools and software</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <dl className="mt-3 divide-y divide-border border-y border-border text-base">
                {g.rows.map(([name, value]) => (
                  <div key={name} className="grid grid-cols-[2fr_3fr] gap-4 py-2.5">
                    <dt className="font-medium">{name}</dt>
                    <dd className="text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Platform availability and supported procedures depend on the VIN, vehicle configuration,
          module, software access, and job condition. All product and manufacturer names are
          trademarks of their respective owners. Auto Lab Solutions is an independent service
          provider and is not affiliated with the listed manufacturers.
        </p>
      </div>
    </section>
  );
}
