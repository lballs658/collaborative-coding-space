const groups = [
  {
    title: "Tuning and module tools",
    rows: [
      ["Master tools", "AutoTuner, MAGICMOTORSPORT FLEX, Alientech KESS3"],
      ["Also used", "HP Tuners, BitBox, PCMflash"],
      ["Modules and immobilizer", "Abrites AVDI, Autel IM608, OBDSTAR"],
      ["Vehicle interface", "CarDAQ-Plus 3"],
    ],
  },
  {
    title: "Factory software",
    rows: [
      ["Ford", "IDS, FDRS, FJDS"],
      ["General Motors", "Techline Connect, Tech2Win"],
      ["FCA / Stellantis", "wiTECH, CDA 6"],
      ["BMW / MINI", "ISTA, INPA, E-Sys, WinKFP"],
      ["Volkswagen / Audi", "ODIS"],
      ["Porsche", "PT4G"],
      ["Jaguar / Land Rover", "SDD"],
      ["Volvo", "VIDA"],
      ["Toyota / Lexus", "Techstream"],
      ["Honda / Acura", "HDS"],
      ["Nissan / Infiniti", "CONSULT"],
      ["Mazda", "IDS, MDARS"],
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
