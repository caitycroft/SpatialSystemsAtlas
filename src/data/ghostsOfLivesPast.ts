import type { SystemMap } from "../types/atlas";

// ─────────────────────────────────────────────────────────────────────────
// Ghosts of Lives Past (the unlived lives).
// A multi agent simulation of the lives Caity could have lived: one self per
// place she lived, three choices each (at eighteen, twenty five, thirty), on a
// shared clock from 2008 to 2031 where the eras act as weather.
//
// This file is system four of the Atlas: the constellation view (selves,
// cities, eras, choices, receipts). The clock, the threads, and the life
// cards come next as their own component; the data model here is the spine
// they attach to. PRD: PRD_The_Unlived_Lives_v0_Oct29 (Parts 2, 3, 6).
//
// Everything marked TODO is Caity's to write (PRD Part 6): the years in each
// place, the three real options at each decision point, the one sentence the
// piece is saying, and what stays out. No private facts live in this file.
// ─────────────────────────────────────────────────────────────────────────

const PLACEHOLDER_SPLAT = "https://sparkjs.dev/assets/splats/butterfly.spz";

// The cast, by place. The real self is listed first and is the only thread
// drawn in full color in the loom view; the others are cyanotype blue.
const PLACES: Array<{
  id: string;
  city: string;
  country: string;
  self: string;
  scene: string; // the industry or scene that place put in reach
  connected: number; // 1 to 5: how connected the city is to the global scene
  col: number; // authored canvas column (0..2)
  row: number; // authored canvas row (0..2)
}> = [
  {
    id: "sf",
    city: "San Francisco",
    country: "United States",
    self: "The one who built",
    scene: "AI, simulation, spatial computing",
    connected: 5,
    col: 0,
    row: 0,
  },
  {
    id: "la",
    city: "Los Angeles",
    country: "United States",
    self: "The one who stayed in film",
    scene: "Film and entertainment",
    connected: 5,
    col: 1,
    row: 0,
  },
  {
    id: "nyc",
    city: "New York",
    country: "United States",
    self: "The one who went east",
    scene: "Interactive media, art, capital",
    connected: 5,
    col: 2,
    row: 0,
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    self: "The one who crossed over",
    scene: "Media, finance, the European scene",
    connected: 5,
    col: 0,
    row: 1,
  },
  {
    id: "berlin",
    city: "Berlin",
    country: "Germany",
    self: "The one who went to the music",
    scene: "Electronic music, clubs, art",
    connected: 4,
    col: 1,
    row: 1,
  },
  {
    id: "shanghai",
    city: "Shanghai",
    country: "China",
    self: "The one who went far",
    scene: "Manufacturing, scale, the other internet",
    connected: 4,
    col: 2,
    row: 1,
  },
  {
    id: "sweden",
    city: "Stockholm",
    country: "Sweden",
    self: "The one who went north",
    scene: "Design, games, a smaller pond",
    connected: 3,
    col: 0,
    row: 2,
  },
  {
    id: "norway",
    city: "Oslo",
    country: "Norway",
    self: "The one who stayed north",
    scene: "Energy, the sea, quiet capital",
    connected: 3,
    col: 1,
    row: 2,
  },
  {
    id: "majorca",
    city: "Majorca",
    country: "Spain",
    self: "The one who stopped",
    scene: "The island, the summer scene, rest",
    connected: 2,
    col: 2,
    row: 2,
  },
];

// Eras as weather: each changes which branches pay. The figures that drive
// the weather belong in the Era table with a source each (PRD Part 3).
const ERAS: Array<{
  id: string;
  name: string;
  years: string;
  summary: string;
  x: number;
}> = [
  {
    id: "era-film",
    name: "Film and entertainment",
    years: "2008 to 2015",
    summary:
      "The years the stories were still made by studios. Craft paid; networks were physical.",
    x: 160,
  },
  {
    id: "era-platform",
    name: "The platform years",
    years: "2015 to 2020",
    summary:
      "Attention moved to feeds. Distribution beat craft; the cities with the platforms grew.",
    x: 400,
  },
  {
    id: "era-pandemic",
    name: "The pandemic",
    years: "2020 to 2022",
    summary:
      "Place stopped mattering for two years, then mattered more than ever.",
    x: 640,
  },
  {
    id: "era-decentral",
    name: "The decentralized wave",
    years: "2021 to 2023",
    summary:
      "Decentralized organizations and the metaverse promise; fast money, faster endings.",
    x: 880,
  },
  {
    id: "era-ai",
    name: "The AI years",
    years: "2023 to 2026",
    summary:
      "The tools learned to pay attention. San Francisco became the only weather that mattered.",
    x: 1120,
  },
  {
    id: "era-worldmodel",
    name: "World models and simulation",
    years: "2026 to 2031",
    summary:
      "Systems become navigable. The selves who can make a system legible are the ones in demand.",
    x: 1300,
  },
];

// The three decision points every self faces.
const CHOICES: Array<{
  id: string;
  name: string;
  age: number;
  summary: string;
  x: number;
}> = [
  {
    id: "choice-18",
    name: "At eighteen",
    age: 18,
    summary:
      "Stay or leave; which school or trade. TODO: the three real options, in Caity's words.",
    x: 300,
  },
  {
    id: "choice-25",
    name: "At twenty five",
    age: 25,
    summary:
      "Which industry; which city. TODO: the three real options, in Caity's words.",
    x: 730,
  },
  {
    id: "choice-30",
    name: "At thirty",
    age: 30,
    summary:
      "Build, join, or allocate. TODO: the three real options, in Caity's words.",
    x: 1160,
  },
];

const selfPosition = (col: number, row: number) => ({
  x: 230 + col * 200,
  y: 330 + row * 150,
});
const cityPosition = (col: number, row: number) => ({
  x: 860 + col * 200,
  y: 330 + row * 150,
});

export const ghostsOfLivesPast: SystemMap = {
  id: "ghosts-of-lives-past",
  name: "Ghosts of Lives Past — The Unlived Lives",
  shortLabel: "Ghosts",
  question:
    "Where would each version of me be in 2031, given the places I lived, the choices on the table, and the weather of the eras?",
  description:
    "Nine selves, one per place, three choices each, on a shared clock from 2008 to 2031. The eras are weather; every number that drives the weather carries its source. The piece observes; it does not rank.",
  lexicon: {
    stakeholder: { label: "Self", glyph: "◇" },
    site: { label: "City", glyph: "▢" },
    policy: { label: "Era", glyph: "✦" },
    metric: { label: "Choice", glyph: "▲" },
    dataSource: { label: "Receipt", glyph: "≡" },
    world: { label: "World", glyph: "◉" },
  },
  nodes: [
    // Eras (top band): the weather.
    ...ERAS.map((e) => ({
      id: e.id,
      type: "policy" as const,
      name: e.name,
      summary: e.summary,
      position: { x: e.x, y: 90 },
      data: [
        { label: "Years", value: e.years },
        {
          label: "Weather figures",
          value:
            "TODO: twenty numbers per era, each with a source (PRD Part 3)",
        },
      ],
    })),

    // Selves (left block): one per place; the real self first.
    ...PLACES.map((p, i) => ({
      id: `self-${p.id}`,
      type: "stakeholder" as const,
      name: p.self,
      summary:
        i === 0
          ? `The life that happened: the thread drawn in full color. Home base ${p.city}.`
          : `A version of Caity whose path runs through ${p.city}. Years, choices, and the one line in her voice are TODO (PRD Part 6).`,
      position: selfPosition(p.col, p.row),
      desires: [
        "Craft: TODO (1 to 5)",
        "Network: TODO (1 to 5)",
        "Risk appetite: TODO (1 to 5)",
        "Capital: TODO (1 to 5)",
      ],
      data: [
        { label: "Place", value: `${p.city}, ${p.country}` },
        { label: "Scene in reach", value: p.scene },
        { label: "Real self", value: i === 0 ? "yes" : "no" },
      ],
    })),

    // Cities (right block): glass rings that glow when a self is in them.
    ...PLACES.map((p) => ({
      id: `city-${p.id}`,
      type: "site" as const,
      name: p.city,
      summary: `${p.city}, ${p.country}. ${p.scene}. Connected to the global scene: ${p.connected} of 5.`,
      position: cityPosition(p.col, p.row),
      data: [
        { label: "Country", value: p.country },
        { label: "Connected (1 to 5)", value: String(p.connected) },
        { label: "Years Caity lived here", value: "TODO" },
        { label: "Cost of living band", value: "TODO (1 to 5)" },
      ],
    })),

    // Choices (lower band): the three decision points.
    ...CHOICES.map((c) => ({
      id: c.id,
      type: "metric" as const,
      name: c.name,
      summary: c.summary,
      position: { x: c.x, y: 820 },
      metric: { value: c.age, unit: "years old" },
    })),

    // Worlds: one realm per city for the headset and loom views; placeholder
    // splats until the Marble captures of the real places exist.
    {
      id: "world-loom",
      type: "world" as const,
      name: "The Loom",
      summary:
        "All nine threads fanning out from one point across the map as the clock runs (PRD Part 4.2, idea 1). Placeholder splat for now.",
      position: { x: 730, y: 650 },
      splatUrl: PLACEHOLDER_SPLAT,
    },
    {
      id: "world-sf",
      type: "world" as const,
      name: "San Francisco, now",
      summary:
        "The city where the real thread is in 2026. Placeholder splat until the Marble capture exists.",
      position: { x: 730, y: 530 },
      splatUrl: PLACEHOLDER_SPLAT,
      geo: { lat: 37.7749, lng: -122.4194 },
    },

    // Receipts (bottom band): where the weather comes from.
    {
      id: "rc-era-data",
      type: "dataSource" as const,
      name: "Industry employment and funding by year",
      summary:
        "The public series that drive the era weather (sector employment, venture funding by sector, platform user counts). TODO: the exact series and links.",
      position: { x: 400, y: 960 },
      source: {
        provider: "Public industry data (TODO: name each series)",
        synthetic: true,
      },
    },
    {
      id: "rc-timeline",
      type: "dataSource" as const,
      name: "Caity's own timeline",
      summary:
        "The places, years, and the three options on the table at eighteen, twenty five, and thirty, written by Caity (PRD Part 6).",
      position: { x: 1060, y: 960 },
      source: { provider: "Caity Croft, orange notebook", synthetic: false },
    },
  ],
  edges: [
    // Every self is shaped by every era (causality), drawn for the real self
    // and the two nearest selves so the graph stays readable; the sim uses all.
    ...ERAS.flatMap((e) =>
      ["sf", "la", "nyc"].map((pid) => ({
        id: `e-${e.id}-${pid}`,
        type: "causality" as const,
        from: e.id,
        to: `self-${pid}`,
        label: "weather",
      })),
    ),
    // Each self lives in its city (relationship).
    ...PLACES.map((p) => ({
      id: `e-self-city-${p.id}`,
      type: "relationship" as const,
      from: `self-${p.id}`,
      to: `city-${p.id}`,
      label: "lived in",
    })),
    // The three choices branch every self (flow); drawn for the real self.
    ...CHOICES.map((c) => ({
      id: `e-${c.id}-sf`,
      type: "flow" as const,
      from: c.id,
      to: "self-sf",
      label: "branch",
    })),
    // The real self's city is a world you can enter; the loom holds all threads.
    {
      id: "e-city-sf-world",
      type: "relationship",
      from: "city-sf",
      to: "world-sf",
      label: "enter",
    },
    ...PLACES.map((p) => ({
      id: `e-self-loom-${p.id}`,
      type: "flow" as const,
      from: `self-${p.id}`,
      to: "world-loom",
      label: "thread",
    })),
    // Receipts feed the eras and the selves.
    {
      id: "e-rc-era",
      type: "relationship",
      from: "rc-era-data",
      to: "era-ai",
      label: "sources",
    },
    {
      id: "e-rc-timeline",
      type: "relationship",
      from: "rc-timeline",
      to: "self-sf",
      label: "sources",
    },
  ],
};
