// Indonesia in Numbers — data file.
// Every figure below is a published statistic, attributed on the page to its
// source: Statistics Indonesia (BPS), the World Bank, or the IMF, as compiled
// in the public series cited in the About section. Years are calendar years.

const YEARS = [2021, 2022, 2023, 2024, 2025];

// Five-year indicator series (BPS / World Bank / IMF, via the Indonesia
// Investments macroeconomic table, updated 18 September 2026).
const SERIES = {
  growth:   { label: "GDP growth", unit: "% per year", values: [3.69, 5.31, 5.05, 5.03, 5.11], note: "Real GDP growth. 2025 was the fastest pace since 2022." },
  inflation:{ label: "Inflation (CPI)", unit: "% per year", values: [1.87, 5.51, 2.61, 1.57, 2.92], note: "Consumer prices, annual. Inside Bank Indonesia's 1.5–3.5% target band in 2025." },
  poverty:  { label: "Poverty rate", unit: "% of population", values: [9.7, 9.6, 9.4, 8.6, 8.2], note: "Share below the national poverty line; September 2025 reading: 8.25%." },
  jobless:  { label: "Unemployment", unit: "% of labour force", values: [6.5, 5.9, 5.3, 4.9, 4.8], note: "Open unemployment (BPS Sakernas). August 2025: 4.85%, about 7.46 million people." },
  pop:      { label: "Population", unit: "millions", values: [274, 275, 277, 282, 284], note: "Mid-year population in millions. The world's fourth-largest country." }
};

// Headline figures for the overview cards (latest published, 2025 unless noted).
const HEADLINES = [
  { k: "Population", v: "284 million", s: "4th largest in the world · 38 provinces" },
  { k: "GDP (nominal)", v: "$1.45 trillion", s: "World Bank 2025 · $5,060 per person" },
  { k: "GDP growth", v: "5.11%", s: "2025 · fastest since 2022" },
  { k: "Human Development Index", v: "75.90", s: "BPS 2025 · high category, up 0.88 points" },
  { k: "Life expectancy", v: "74.47 years", s: "BPS 2025 · up 0.32 years in a year" },
  { k: "Poverty rate", v: "8.25%", s: "September 2025 · lowest in recent years" }
];

// Human development components, BPS, 2020–2025 (official release No. 104/11/Th. XXVIII).
const HDI_YEARS = [2020, 2021, 2022, 2023, 2024, 2025];
const HDI_SERIES = {
  life: { label: "Life expectancy (years)", values: [73.37, 73.46, 73.70, 73.93, 74.15, 74.47] },
  mys:  { label: "Mean years of schooling", values: [8.48, 8.54, 8.69, 8.77, 8.85, 9.07] },
  eys:  { label: "Expected years of schooling", values: [12.98, 13.08, 13.10, 13.15, 13.21, 13.30] }
};

// Provincial HDI 2025 (BPS): the extremes and the national picture.
const REGIONS = {
  highest: [
    { name: "Jakarta", hdi: 85.05, note: "The capital — highest in the country" },
    { name: "Yogyakarta", hdi: "80+", note: "Very high category; the country's education capital" },
    { name: "Riau Islands", hdi: 80.53, note: "Rose to very high in 2025" }
  ],
  lowest: [
    { name: "Highland Papua", hdi: 54.91, note: "The only province in the low category" },
    { name: "The Jakarta–Papua gap", hdi: "30.1 pts", note: "85.05 against 54.91 — the spread development must close" }
  ],
  bands: [
    { band: "Very high (80+)", count: 3 },
    { band: "High (70–79.9)", count: 30 },
    { band: "Medium (60–69.9)", count: 4 },
    { band: "Low (under 60)", count: 1 }
  ]
};

const FACTS = [
  { k: "Provinces", v: "38", s: "Newest: the four Papuan provinces of 2022" },
  { k: "Employed people", v: "146.5 million", s: "2025, up 1.9 million in a year (BPS)" },
  { k: "Youth unemployment", v: "13.0%", s: "2025 estimate" },
  { k: "Gini ratio", v: "0.344", s: "2025 — medium inequality" },
  { k: "School expectation", v: "13.30 years", s: "A 7-year-old's expected schooling, 2025" },
  { k: "Spending per person", v: "Rp 12.80 million", s: "Adjusted real expenditure per year, 2025" }
];
