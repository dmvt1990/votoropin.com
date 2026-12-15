// src/data/rhix-constituents.ts
// Constituents of RHIX as of latest rebalancing: 2026-08-31 semi-annual
// review (v2.1) — MOEX share counts and free floats, weights at 2026-08-28 closes. To update at each
// rebalancing: edit the values below and commit.

export type Constituent = {
  ticker: string;
  name: string;
  nameRu?: string;
  subIndustry: string;
  subIndustryRu?: string;
  sharesMillions: number;
  freeFloatPct: number;     // 0–100
  weightPct: number;        // 0–100
};

export const RHIX_AS_OF = "2026-08-31";

export const RHIX_CONSTITUENTS: Constituent[] = [
  {
    ticker: "MDMG",
    name: "MD Medical Group",
    subIndustry: "HC Providers & Services",
    subIndustryRu: "Поставщики медицинских услуг",
    sharesMillions: 75.1,
    freeFloatPct: 27,
    weightPct: 44.81,
  },
  {
    ticker: "GEMC",
    name: "European Medical Center",
    subIndustry: "HC Providers & Services",
    subIndustryRu: "Поставщики медицинских услуг",
    sharesMillions: 90.0,
    freeFloatPct: 27,
    weightPct: 24.69,
  },
  {
    ticker: "OZPH",
    name: "Ozon Pharmaceuticals",
    subIndustry: "Pharmaceuticals",
    subIndustryRu: "Фармацевтика",
    sharesMillions: 1167.7,
    freeFloatPct: 20,
    weightPct: 16.87,
  },
  {
    ticker: "PRMD",
    name: "Promomed",
    subIndustry: "Pharmaceuticals / Biotech",
    subIndustryRu: "Фармацевтика / биотехнологии",
    sharesMillions: 212.5,
    freeFloatPct: 9,
    weightPct: 12.36,
  },
  {
    ticker: "ABIO",
    name: "Artgen Biotech",
    subIndustry: "Biotechnology",
    subIndustryRu: "Биотехнологии",
    sharesMillions: 92.6,
    freeFloatPct: 18,
    weightPct: 1.27,
  },
];
