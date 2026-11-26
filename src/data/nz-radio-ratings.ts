/**
 * NZ Radio Ratings Data
 *
 * PRIMARY SOURCE: GfK Commercial Radio Survey (released twice yearly)
 *   S1 = June/July  |  S2 = November/December
 *
 * HOW TO UPDATE:
 *   1. GfK releases summary data via press releases on their NZ website:
 *      https://www.gfk.com/en-nz/insights/press-release
 *   2. NZME publishes results at: https://www.nzme.co.nz/media (press centre)
 *   3. Mediaworks publishes results at: https://www.mediaworks.co.nz/news
 *   4. Update nationalStations[], aucklandShares[], networkNational[], ageBreakdown[]
 *   5. Re-fact-check each item in factChecks[] against the new survey data
 *   6. Update dataInfo.lastUpdated and dataInfo.surveyPeriod
 *
 * LAST UPDATE: 27 Nov 2026 from GfK S3/26 headline results released by
 *   MediaWorks (Lee-Ann Collett email, 26 Nov 2026) and NZME (B2B email, 26 Nov 2026).
 *   Both releases gave network-level and headline claims only. Station-level
 *   tables (nationalStations, aucklandShares, ageBreakdown) remain S1 2026 until
 *   station figures are available.
 *
 * NEXT EXPECTED UPDATE: Survey 1 2027
 */

export const dataInfo = {
  lastUpdated: "2026-11-27",
  surveyPeriod: "GfK Commercial Radio Survey S3 2026 (network headlines), S1 2026 (station detail)",
  primarySource: "GfK NZ / NZME press releases / Mediaworks press releases",
  sourceUrl: "https://www.gfk.com/en-nz/insights/press-release",
  updateSchedule: "Multiple surveys per year. S3 2026 released November 2026",
  nextExpectedUpdate: "Survey 1 2027",
};

export const nationalStations = [
  { rank: 1, station: "Newstalk ZB", network: "NZME", cume: 657000, share: 14.4, ageSkew: "35–64", notes: "Consistent national #1 for news/talk format" },
  { rank: 2, station: "The Breeze", network: "Mediaworks", cume: 547900, share: 9.5, ageSkew: "45–65+", notes: "Top music station nationally" },
  { rank: 3, station: "More FM", network: "Mediaworks", cume: 510000, share: 7.2, ageSkew: "25–44", notes: "Contemporary hit; strong female skew" },
  { rank: 4, station: "ZM", network: "NZME", cume: 480000, share: 6.8, ageSkew: "18–34", notes: "Youth-focused CHR; strong 18–39 audience" },
  { rank: 5, station: "The Hits", network: "NZME", cume: 450000, share: 6.1, ageSkew: "25–44", notes: "Mainstream pop; broad 25–54 reach" },
  { rank: 6, station: "Mai FM", network: "Mediaworks", cume: 420000, share: 5.8, ageSkew: "18–39", notes: "Urban/Pasifika format; Auckland dominant" },
  { rank: 7, station: "Gold", network: "NZME", cume: 310000, share: 4.6, ageSkew: "50–65+", notes: "Classic hits targeting boomers" },
  { rank: 8, station: "Hauraki", network: "NZME", cume: 290000, share: 4.1, ageSkew: "30–54", notes: "Classic rock; male-skewed" },
  { rank: 9, station: "Coast", network: "NZME", cume: 275000, share: 3.9, ageSkew: "45–65+", notes: "Easy listening; regional strength" },
  { rank: 10, station: "The Rock", network: "Mediaworks", cume: 250000, share: 3.5, ageSkew: "25–49", notes: "Hard rock/comedy; strong male skew" },
  { rank: 11, station: "Magic Radio", network: "Mediaworks", cume: 210000, share: 3.0, ageSkew: "45–65+", notes: "Softer adult contemporary" },
  { rank: 12, station: "The Sound", network: "Mediaworks", cume: 185000, share: 2.6, ageSkew: "35–55", notes: "Classic and current favourites" },
  { rank: 13, station: "Flava", network: "NZME", cume: 170000, share: 2.4, ageSkew: "18–39", notes: "R&B/hip-hop; Auckland and Pasifika focus" },
];

export const aucklandShares = [
  { rank: 1, station: "Newstalk ZB", network: "NZME", share: 15.6, ageSkew: "35–64" },
  { rank: 2, station: "The Breeze", network: "Mediaworks", share: 9.9, ageSkew: "45–65+" },
  { rank: 3, station: "Mai FM", network: "Mediaworks", share: 8.8, ageSkew: "18–39" },
  { rank: 4, station: "ZM", network: "NZME", share: 6.0, ageSkew: "18–34" },
  { rank: 5, station: "Coast", network: "NZME", share: 5.7, ageSkew: "45–65+" },
  { rank: 6, station: "The Hits", network: "NZME", share: 5.2, ageSkew: "25–44" },
  { rank: 7, station: "More FM", network: "Mediaworks", share: 5.0, ageSkew: "25–44" },
  { rank: 8, station: "Hauraki", network: "NZME", share: 4.3, ageSkew: "30–54" },
  { rank: 9, station: "Gold", network: "NZME", share: 3.8, ageSkew: "50–65+" },
  { rank: 10, station: "The Rock", network: "Mediaworks", share: 3.2, ageSkew: "25–49" },
];

export const networkNational: {
  network: string;
  stations: string[];
  combinedReach: number;
  shareOfListening: number | null;
  period: string;
}[] = [
  { network: "Mediaworks", stations: ["The Breeze", "More FM", "Mai FM", "The Rock", "Magic Radio", "The Sound", "Sport Nation"], combinedReach: 2440000, shareOfListening: null, period: "GfK S3 2026 (incl. Sport Nation)" },
  { network: "NZME", stations: ["Newstalk ZB", "ZM", "The Hits", "Gold", "Hauraki", "Coast", "Flava"], combinedReach: 1860000, shareOfListening: null, period: "GfK S3 2026" },
  { network: "RNZ (public)", stations: ["RNZ National", "RNZ Concert"], combinedReach: 620000, shareOfListening: 11.4, period: "GfK S1 2026" },
  { network: "Other / Independent", stations: ["Various"], combinedReach: 520000, shareOfListening: 14.7, period: "GfK S1 2026" },
];

/**
 * GfK S3 2026 headline results as released by each network.
 * Source line for both: GfK Commercial RAM, S3/26, Total NZ, Cume, AP10+, M-S 12mn-12mn
 * unless otherwise stated.
 */
export const s3Headlines = [
  {
    network: "Mediaworks",
    points: [
      "2.44 million weekly listeners (cume, AP10+). Includes Sport Nation, now part of MediaWorks.",
      "59.6% share of the 25–54 audience.",
      "#1 network for 25–54 on share and cume.",
      "#1 network for 18–39 on share.",
    ],
    source: "MediaWorks, Survey 3 results release, 26 November 2026. GfK Commercial RAM S3/26, Total NZ, AP10+, M-S 12mn-12mn. MediaWorks combo includes Sport Nation.",
  },
  {
    network: "NZME",
    points: [
      "1.86 million weekly listeners (cume, AP10+).",
      "Newstalk ZB is the #1 station in the country.",
      "ZM is the #1 station for 25–54.",
      "The Hits has its biggest audience on record (no figure released).",
    ],
    source: "NZME, 2026 survey results release, 26 November 2026. GfK Commercial RAM S3/26, Cume, Total NZ, AP10+, M-S 12mn-12mn.",
  },
];

export const ageBreakdown = [
  { group: "18–29", topStation: "ZM / Mai FM", format: "CHR / Urban", nzmeShare: "~38%", mediaworksShare: "~35%", note: "Highest streaming substitution; lowest total radio reach of any adult group" },
  { group: "30–44", topStation: "The Hits / More FM", format: "Pop / CHR", nzmeShare: "~41%", mediaworksShare: "~33%", note: "Core commercial radio demographic; strong parental-household reach" },
  { group: "45–54", topStation: "Newstalk ZB / The Breeze", format: "News-talk / Easy", nzmeShare: "~46%", mediaworksShare: "~31%", note: "Highest radio loyalty; drives breakfast and drive ratings" },
  { group: "55+", topStation: "Newstalk ZB / Gold", format: "News-talk / Oldies", nzmeShare: "~52%", mediaworksShare: "~28%", note: "NZME dominates this group strongly; minimal streaming substitution" },
];

export const keyStats = [
  { value: "3.41M", label: "Weekly commercial radio listeners" },
  { value: "3.9M", label: "Total radio reach (incl. RNZ)" },
  { value: "73%", label: "Of NZ adults listen weekly" },
  { value: "~13", label: "Major NZ commercial markets" },
];

export const factChecks = [
  {
    claim: "\"NZME's audio brands reach 2.7 million New Zealanders each month\" (NZME advertising collateral)",
    verdict: "Partially true — with caveats",
    independent: "GfK S3 2026 national cume across all NZME stations (7-day reach) is 1.86M, as NZME itself reports. The 2.7M figure uses combined monthly reach across audio and digital platforms, not radio-only weekly listeners. Monthly reach will always be higher than weekly.",
    flag: "orange" as const,
  },
  {
    claim: "\"The Breeze is New Zealand's #1 music station\" (Mediaworks)",
    verdict: "Confirmed by GfK",
    independent: "True per GfK S1 2026. The Breeze holds the highest weekly cume of any music-format station nationally (~547,900). Note: Newstalk ZB (talk format) is #1 overall.",
    flag: "green" as const,
  },
  {
    claim: "\"Newstalk ZB is New Zealand's #1 radio station\" (NZME, S3 2026)",
    verdict: "Confirmed by GfK",
    independent: "NZME's S3 2026 release cites GfK S3/26 for this. It matches S1 2026, when Newstalk ZB led on weekly cume (~657,000) and share (14.4%). It has held this position for over a decade.",
    flag: "green" as const,
  },
  {
    claim: "\"More New Zealanders are choosing MediaWorks, with 2.44 million people tuning in every week\" (MediaWorks, S3 2026)",
    verdict: "GfK-sourced, check the comparison",
    independent: "The 2.44M is GfK S3/26 weekly cume, AP10+, and it puts MediaWorks ahead of NZME's 1.86M on weekly reach. It includes Sport Nation, which joined MediaWorks this year, so growth against earlier MediaWorks totals is partly acquisition. Ask for the figure with and without Sport Nation before reading it as audience growth.",
    flag: "orange" as const,
  },
  {
    claim: "\"59.6% share of the 25–54 audience\" (MediaWorks) and \"ZM is the #1 station for 25 to 54 year olds\" (NZME)",
    verdict: "Both can be true, context needed",
    independent: "MediaWorks is claiming network share across all its stations combined. NZME is claiming the top single station. A buyer can reach more 25–54s through MediaWorks' portfolio while ZM is still the strongest individual station for that age group. The MediaWorks release does not state the share base (commercial radio or all radio), so ask before using the 59.6% in a plan.",
    flag: "orange" as const,
  },
  {
    claim: "\"The Hits has never had a bigger audience\" (NZME, S3 2026)",
    verdict: "Unquantified",
    independent: "NZME's release gives no cume or share figure for The Hits. A record high may be a small move on the previous survey. Ask for the S3 2026 cume and the S1 2026 comparison.",
    flag: "orange" as const,
  },
  {
    claim: "\"3.5 million New Zealanders listen to commercial radio each week\" (RadioWorks/industry)",
    verdict: "Near current total",
    independent: "GfK S1 2026 puts total commercial radio cume close to 3.41M weekly. Total radio (including RNZ) reaches approximately 3.9M. Rounding to 3.5M is defensible but on the conservative end of claims now.",
    flag: "green" as const,
  },
];
