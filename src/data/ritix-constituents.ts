// src/data/ritix-constituents.ts
// Constituents of RITIX as of the last quarterly rebalancing.
// Weights: Q4 2026 rebalance (2026-10-01); recovered from production
// ritix_units.json (units = w / price) at the 2026-10-01 MOEX close.
// No membership change from Q3.
// Free-float coefficients: MOEX published table as at 25 Dec 2026, parsed
// 2026-12-25 (Q1 2027 pre-rebalance update). Re-read at every quarterly rebalance.

import type { Constituent } from "./rhix-constituents";

export const RITIX_AS_OF = "2026-12-25";

export const RITIX_CONSTITUENTS: Constituent[] = [
  { ticker: "YDEX", name: "Yandex (MKPAO)",         subIndustry: "Internet / Software",    sharesMillions: 0, freeFloatPct: 26, weightPct: 32.18 },
  { ticker: "OZON", name: "Ozon Holdings",           subIndustry: "Internet / E-commerce",  sharesMillions: 0, freeFloatPct: 26, weightPct: 22.27 },
  { ticker: "HEAD", name: "HeadHunter (MKPAO)",      subIndustry: "Internet / Services",    sharesMillions: 0, freeFloatPct: 53, weightPct: 13.77 },
  { ticker: "CNRU", name: "CIAN",                    subIndustry: "Internet / Marketplace", sharesMillions: 0, freeFloatPct: 37, weightPct: 7.49 },
  { ticker: "POSI", name: "Positive Technologies",   subIndustry: "Cybersecurity",          sharesMillions: 0, freeFloatPct: 27, weightPct: 6.98 },
  { ticker: "VKCO", name: "VK Company",              subIndustry: "Internet Platforms",     sharesMillions: 0, freeFloatPct: 25, weightPct: 6.03 },
  { ticker: "ASTR", name: "Astra Group",             subIndustry: "Enterprise Software",    sharesMillions: 0, freeFloatPct: 16, weightPct: 4.60 },
  { ticker: "SOFL", name: "Softline",                subIndustry: "IT Services",            sharesMillions: 0, freeFloatPct: 23, weightPct: 3.13 },
  { ticker: "DIAS", name: "Diasoft",                 subIndustry: "Enterprise Software",    sharesMillions: 0, freeFloatPct: 16, weightPct: 2.16 },
  { ticker: "IVAT", name: "IVA Technologies",        subIndustry: "Enterprise Software",    sharesMillions: 0, freeFloatPct: 11, weightPct: 1.40 },
];

// Editorial sub-sector grouping used by the sub-sector map. This is a
// presentation layer only — the methodology screens a single GICS Information
// Technology universe and knows nothing about sub-sectors. Every constituent
// must appear in exactly one group; unlisted tickers are silently dropped from
// the map, so revisit this list at any reconstitution.
import type { SubSector } from "../components/SubSectorMap.astro";

export const RITIX_SUBSECTORS: SubSector[] = [
  {
    key: "internet",
    name: "Internet platforms & e-commerce",
    nameRu: "Интернет-платформы и e-commerce",
    tickers: ["YDEX", "OZON", "VKCO"],
  },
  {
    key: "classifieds",
    name: "Classifieds & HR-tech",
    nameRu: "Классифайды и HR-tech",
    tickers: ["HEAD", "CNRU"],
  },
  {
    key: "enterprise",
    name: "Enterprise software",
    nameRu: "Корпоративное ПО",
    tickers: ["ASTR", "DIAS", "IVAT"],
  },
  {
    key: "security",
    name: "Cybersecurity",
    nameRu: "Кибербезопасность",
    tickers: ["POSI"],
  },
  {
    key: "services",
    name: "IT services & integration",
    nameRu: "IT-услуги и интеграция",
    tickers: ["SOFL"],
  },
];

// Aggregate performance metrics for calendar 2025, recomputed 2026-07-29 from
// the corrected level series (v1.5 fixed-units + MOEX free-float correction).
// Supersedes the figures carried from the original 2025 performance report,
// which predated both restatements. Update at each report cycle.
export const RITIX_PERFORMANCE_2025 = {
  startDate: "2025-01-03",
  endDate: "2025-12-30",
  startingLevel: 1000.00,
  endingLevel: 955.88,
  periodHigh: 1115.66,
  periodHighDate: "2025-02-25",
  periodLow: 875.55,
  periodLowDate: "2025-10-15",
  totalReturnPct: -4.41,
  annualizedReturnPct: -4.46,
  annualizedVolPct: 23.80,
  sharpe: -1.55,
  maxDrawdownPct: -21.52,
  maxDrawdownDate: "2025-10-15",
  bestDayPct: 4.98,
  bestDayDate: "2025-10-16",
  worstDayPct: -5.26,
  worstDayDate: "2025-04-04",
  tradingDays: 254,
};
