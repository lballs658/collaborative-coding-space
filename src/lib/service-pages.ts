export const SITE_URL = "https://autolabsolutions.net";

export type ServicePage = {
  slug: string;
  name: string;
  cardBody: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  jobs: string[];
  tools: string[];
  send: string[];
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "ecu-tcu-cloning",
    name: "ECU & TCU cloning",
    cardBody: "Copy the original module's data to a compatible replacement so it matches the car.",
    title: "ECU & TCU Cloning in NJ & NYC | Auto Lab Solutions",
    description:
      "Mobile ECU and TCU cloning for shops in North Jersey and NYC. We copy your original module to a compatible replacement at your location. Text the VIN.",
    h1: "Mobile ECU & TCU cloning in North Jersey & NYC",
    intro:
      "When an engine or transmission computer fails, cloning moves the data from the original module to a compatible replacement. The replacement then carries the original car's identity, which can avoid a separate setup or immobilizer procedure. We do the work at your shop.",
    jobs: [
      "Failed or water-damaged ECU replaced with a used unit",
      "Used TCU or mechatronic control unit matched to the car",
      "Original module that still reads on the bench but no longer runs the car",
      "Donor module checked for compatibility before you buy it",
    ],
    tools: [
      "AutoTuner",
      "MAGICMOTORSPORT FLEX",
      "Alientech KESS3",
      "BitBox",
      "PCMflash",
      "Abrites AVDI",
    ],
    send: [
      "VIN of the car",
      "Part numbers from the original and replacement modules",
      "Clear photos of both module labels",
      "Whether the original module still powers up or communicates",
    ],
    faqs: [
      {
        q: "Does the replacement module need the same part number?",
        a: "Often it needs the same hardware family, and sometimes the exact part number. Send photos of both labels before you buy a donor and we will check them.",
      },
      {
        q: "Can you clone a module that is completely dead?",
        a: "Sometimes. It depends on whether the data can still be read. If it can't, programming a replacement to the car may be an option instead.",
      },
    ],
  },
  {
    slug: "module-programming",
    name: "Module programming & coding",
    cardBody:
      "New and used module setup, coding, software updates, and relearns with factory software.",
    title: "Mobile Module Programming NJ & NYC | Auto Lab Solutions",
    description:
      "On-site programming and coding for new and used modules in North Jersey and NYC. Factory software for major brands. For repair shops, body shops and dealers.",
    h1: "Mobile module programming & coding in North Jersey & NYC",
    intro:
      "You install the module and we bring the software. We program, code and set up replacement modules at your shop with factory software where supported, so the car can be finished without a trip to the dealer.",
    jobs: [
      "New module programming after replacement",
      "Used module setup where the vehicle supports it",
      "Coding and configuration after collision repair",
      "Factory software updates",
      "Relearns and adaptations that finish a programming job",
    ],
    tools: [
      "Ford FDRS and FJDS",
      "GM Techline Connect",
      "Stellantis wiTECH",
      "BMW ISTA and E-Sys",
      "VW / Audi ODIS",
      "CarDAQ-Plus 3",
      "Stable programming power supply",
    ],
    send: [
      "VIN of the car",
      "Which module was replaced, and whether it is new or used",
      "Part number on the replacement module",
      "Address where the car is located",
    ],
    faqs: [
      {
        q: "Can you program a used module?",
        a: "On many vehicles, yes. Some modules lock to the first car they are installed in. Send the VIN and part number before buying a used one.",
      },
      {
        q: "Should the module be installed before you arrive?",
        a: "Usually, yes, with the battery in good condition. If the job needs bench work first, we will tell you when you book.",
      },
    ],
  },
  {
    slug: "immobilizer-programming",
    name: "Immobilizer programming",
    cardBody: "NASTF-credentialed immobilizer and key-related programming for supported vehicles.",
    title: "Immobilizer Programming NJ & NYC | Auto Lab Solutions",
    description:
      "NASTF-credentialed mobile immobilizer and key-related programming in North Jersey and NYC, including after ECU or security module replacement. Text the VIN.",
    h1: "Mobile immobilizer programming in North Jersey & NYC",
    intro:
      "A replaced engine computer, cluster or security module can leave a car that cranks but won't start, or won't recognize its key. We match the modules and keys at your location on supported vehicles. We are NASTF-credentialed for vehicle security work.",
    jobs: [
      "Immobilizer matching after ECU replacement",
      "Security, cluster or gateway module replacement",
      "Key-related programming on supported vehicles",
      "Used security-related modules, where supported",
    ],
    tools: ["Abrites AVDI", "Autel IM608", "OBDSTAR", "CarDAQ-Plus 3 with factory software"],
    send: [
      "VIN of the car",
      "Which module was replaced and its part number",
      "How many working keys you have",
      "Proof of ownership or authorization",
    ],
    faqs: [
      {
        q: "Why do you ask for proof of ownership?",
        a: "Immobilizer and key work is security-related. We confirm that the person requesting it owns the vehicle or is authorized to have the work done.",
      },
      {
        q: "Do you need a working key?",
        a: "It depends on the vehicle. A working key usually makes the job simpler, so tell us how many you have.",
      },
    ],
  },
  {
    slug: "ecu-tuning",
    name: "ECU & TCU tuning",
    cardBody: "Engine and transmission calibration on professional master tools, reviewed by vehicle.",
    title: "Mobile ECU & TCU Tuning NJ & NYC | Auto Lab Solutions",
    description:
      "Mobile ECU and TCU tuning in North Jersey and NYC using professional master tools. For performance shops and private clients. Text your VIN to check support.",
    h1: "Mobile ECU & TCU tuning in North Jersey & NYC",
    intro:
      "We read and write supported engine and transmission computers with professional master tools. Every request is reviewed by vehicle, controller and hardware before we quote it.",
    jobs: [
      "ECU calibration for supported vehicles",
      "TCU calibration to suit the engine setup",
      "File reading and writing for performance shops",
      "Bench or boot-mode access when OBD isn't supported",
    ],
    tools: [
      "AutoTuner (master)",
      "MAGICMOTORSPORT FLEX (master)",
      "Alientech KESS3 (master)",
      "HP Tuners",
      "BitBox",
      "PCMflash",
    ],
    send: [
      "VIN and mileage",
      "Engine, transmission and any hardware changes",
      "Fuel you normally use",
      "Any previous tune, and who did it",
    ],
    faqs: [
      {
        q: "Can every car be tuned through the OBD port?",
        a: "No. Some controllers must be read on the bench. We confirm the method and price before scheduling.",
      },
      {
        q: "Does the car need to be healthy first?",
        a: "Yes. Existing faults should be repaired before tuning.",
      },
    ],
  },
  {
    slug: "bmw-programming",
    name: "BMW & MINI programming",
    cardBody: "DME, EGS and module programming, coding and cloning for BMW and MINI.",
    title: "BMW Programming & Coding NJ & NYC | Auto Lab Solutions",
    description:
      "Mobile BMW and MINI programming, coding and DME/EGS cloning in North Jersey and NYC. We come to your shop with ISTA, E-Sys and AVDI. Text the VIN.",
    h1: "Mobile BMW & MINI programming in North Jersey & NYC",
    intro:
      "We handle programming and coding for BMW and MINI at your shop, from a replacement engine computer to a used transmission module. Tell us the chassis and module, and we will confirm what is supported.",
    jobs: [
      "DME and DDE replacement programming or cloning",
      "EGS (transmission) module matching",
      "Module coding after replacement or collision repair",
      "CAS, FEM and BDC work on supported vehicles",
      "ECU and TCU tuning on supported controllers",
    ],
    tools: [
      "ISTA",
      "E-Sys",
      "INPA and WinKFP",
      "Abrites AVDI",
      "AutoTuner",
      "MAGICMOTORSPORT FLEX",
    ],
    send: [
      "VIN and model",
      "Module name and part number",
      "Whether the replacement is new or used",
      "Number of working keys, if the job involves CAS, FEM or BDC",
    ],
    faqs: [
      {
        q: "Can a used BMW DME be installed?",
        a: "Often, if it is compatible and the original data can be moved or matched. Send both part numbers before buying one.",
      },
      {
        q: "Are you affiliated with BMW?",
        a: "No. Auto Lab Solutions is an independent service provider.",
      },
    ],
  },
  {
    slug: "vw-audi-programming",
    name: "VW & Audi programming",
    cardBody: "ECU, TCU and module programming, coding and cloning for Volkswagen and Audi.",
    title: "VW & Audi Programming NJ & NYC | Auto Lab Solutions",
    description:
      "Mobile Volkswagen and Audi programming, coding, and ECU/TCU cloning in North Jersey and NYC. ODIS, AVDI and master tools at your shop. Text the VIN.",
    h1: "Mobile VW & Audi programming in North Jersey & NYC",
    intro:
      "Replacement modules on Volkswagen and Audi vehicles often need coding, immobilizer matching or cloning before they work. We bring factory software and professional tools to your shop and confirm support by VIN first.",
    jobs: [
      "ECU replacement, cloning and immobilizer matching",
      "DSG and automatic TCU matching on supported units",
      "Module coding after replacement",
      "Cluster and gateway work on supported vehicles",
      "ECU and TCU tuning on supported controllers",
    ],
    tools: ["ODIS", "Abrites AVDI", "AutoTuner", "MAGICMOTORSPORT FLEX", "Alientech KESS3"],
    send: [
      "VIN and model",
      "Engine and transmission",
      "Part numbers for the original and replacement modules",
      "Number of working keys",
    ],
    faqs: [
      {
        q: "Will a used ECU work without programming?",
        a: "Usually not. The immobilizer data normally has to match the car, by cloning or by adapting the replacement.",
      },
      {
        q: "Are you affiliated with Volkswagen or Audi?",
        a: "No. Auto Lab Solutions is an independent service provider.",
      },
    ],
  },
];
