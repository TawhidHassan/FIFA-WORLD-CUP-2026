import type { Fixture, Group, GroupId, Team } from "./types";

/* -------------------------------------------------------------------------- */
/*  TEAMS — all 48 teams, extracted from the FIFA World Cup 2026 fixture poster */
/* -------------------------------------------------------------------------- */

interface RawTeam {
  code: string;
  name: string;
  iso: string;
  group: GroupId;
}

const RAW_TEAMS: RawTeam[] = [
  // Group A
  { code: "MEX", name: "Mexico", iso: "MX", group: "A" },
  { code: "RSA", name: "South Africa", iso: "ZA", group: "A" },
  { code: "KOR", name: "South Korea", iso: "KR", group: "A" },
  { code: "CZE", name: "Czechia", iso: "CZ", group: "A" },
  // Group B
  { code: "CAN", name: "Canada", iso: "CA", group: "B" },
  { code: "BIH", name: "Bosnia & Herzegovina", iso: "BA", group: "B" },
  { code: "QAT", name: "Qatar", iso: "QA", group: "B" },
  { code: "SUI", name: "Switzerland", iso: "CH", group: "B" },
  // Group C
  { code: "BRA", name: "Brazil", iso: "BR", group: "C" },
  { code: "MAR", name: "Morocco", iso: "MA", group: "C" },
  { code: "HAI", name: "Haiti", iso: "HT", group: "C" },
  { code: "SCO", name: "Scotland", iso: "GB-SCT", group: "C" },
  // Group D
  { code: "USA", name: "United States", iso: "US", group: "D" },
  { code: "PAR", name: "Paraguay", iso: "PY", group: "D" },
  { code: "AUS", name: "Australia", iso: "AU", group: "D" },
  { code: "TUR", name: "Türkiye", iso: "TR", group: "D" },
  // Group E
  { code: "GER", name: "Germany", iso: "DE", group: "E" },
  { code: "CUW", name: "Curaçao", iso: "CW", group: "E" },
  { code: "CIV", name: "Côte d'Ivoire", iso: "CI", group: "E" },
  { code: "ECU", name: "Ecuador", iso: "EC", group: "E" },
  // Group F
  { code: "NED", name: "Netherlands", iso: "NL", group: "F" },
  { code: "JPN", name: "Japan", iso: "JP", group: "F" },
  { code: "SWE", name: "Sweden", iso: "SE", group: "F" },
  { code: "TUN", name: "Tunisia", iso: "TN", group: "F" },
  // Group G
  { code: "BEL", name: "Belgium", iso: "BE", group: "G" },
  { code: "EGY", name: "Egypt", iso: "EG", group: "G" },
  { code: "IRN", name: "Iran", iso: "IR", group: "G" },
  { code: "NZL", name: "New Zealand", iso: "NZ", group: "G" },
  // Group H
  { code: "ESP", name: "Spain", iso: "ES", group: "H" },
  { code: "CPV", name: "Cape Verde", iso: "CV", group: "H" },
  { code: "KSA", name: "Saudi Arabia", iso: "SA", group: "H" },
  { code: "URU", name: "Uruguay", iso: "UY", group: "H" },
  // Group I
  { code: "FRA", name: "France", iso: "FR", group: "I" },
  { code: "SEN", name: "Senegal", iso: "SN", group: "I" },
  { code: "IRQ", name: "Iraq", iso: "IQ", group: "I" },
  { code: "NOR", name: "Norway", iso: "NO", group: "I" },
  // Group J
  { code: "ARG", name: "Argentina", iso: "AR", group: "J" },
  { code: "ALG", name: "Algeria", iso: "DZ", group: "J" },
  { code: "AUT", name: "Austria", iso: "AT", group: "J" },
  { code: "JOR", name: "Jordan", iso: "JO", group: "J" },
  // Group K
  { code: "POR", name: "Portugal", iso: "PT", group: "K" },
  { code: "CGO", name: "Congo", iso: "CG", group: "K" },
  { code: "UZB", name: "Uzbekistan", iso: "UZ", group: "K" },
  { code: "COL", name: "Colombia", iso: "CO", group: "K" },
  // Group L
  { code: "ENG", name: "England", iso: "GB-ENG", group: "L" },
  { code: "CRO", name: "Croatia", iso: "HR", group: "L" },
  { code: "GHA", name: "Ghana", iso: "GH", group: "L" },
  { code: "PAN", name: "Panama", iso: "PA", group: "L" },
];

/** Convert an ISO region code into a flag emoji (handles GB subdivisions). */
function isoToFlag(iso: string): string {
  if (iso === "GB-ENG") return "🏴󠁧󠁢󠁥󠁮󠁧󠁿";
  if (iso === "GB-SCT") return "🏴󠁧󠁢󠁳󠁣󠁴󠁿";
  if (iso === "GB-WLS") return "🏴󠁧󠁢󠁷󠁬󠁳󠁿";
  return iso
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export const TEAMS: Team[] = RAW_TEAMS.map((t) => ({
  ...t,
  flag: isoToFlag(t.iso),
}));

export const TEAM_BY_CODE: Record<string, Team> = Object.fromEntries(
  TEAMS.map((t) => [t.code, t]),
);

export function getTeam(code: string): Team {
  return TEAM_BY_CODE[code];
}

/* -------------------------------------------------------------------------- */
/*  GROUPS                                                                     */
/* -------------------------------------------------------------------------- */

export const GROUP_IDS: GroupId[] = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L",
];

export const GROUPS: Group[] = GROUP_IDS.map((id) => ({
  id,
  teams: TEAMS.filter((t) => t.group === id).map((t) => t.code),
}));

/* -------------------------------------------------------------------------- */
/*  FIXTURES — 72 group-stage matches, exactly as printed on the Touchline      */
/*  fixture table. Times are Bangladesh Standard Time (UTC+6); chronological.   */
/* -------------------------------------------------------------------------- */

type RawFixture = [
  group: GroupId,
  day: number,
  time: string,
  venue: string,
  home: string,
  away: string,
];

// prettier-ignore
const RAW_FIXTURES: RawFixture[] = [
  ["A", 12, "01:00", "Mexico City",   "MEX", "RSA"],
  ["A", 12, "08:00", "Guadalajara",   "KOR", "CZE"],
  ["B", 13, "05:00", "Toronto",       "CAN", "BIH"],
  ["D", 13, "07:00", "Los Angeles",   "USA", "PAR"],
  ["B", 14, "04:00", "San Francisco", "QAT", "SUI"],
  ["C", 14, "04:00", "New Jersey",    "BRA", "MAR"],
  ["C", 14, "07:00", "Boston",        "HAI", "SCO"],
  ["D", 14, "10:00", "Vancouver",     "AUS", "TUR"],
  ["E", 15, "23:00", "Houston",       "GER", "CUW"],
  ["F", 15, "02:00", "Dallas",        "NED", "JPN"],
  ["E", 15, "05:00", "Philadelphia",  "CIV", "ECU"],
  ["F", 15, "08:00", "Monterrey",     "SWE", "TUN"],
  ["H", 15, "22:00", "Atlanta",       "ESP", "CPV"],
  ["G", 16, "01:00", "Seattle",       "BEL", "EGY"],
  ["H", 16, "04:00", "Miami",         "KSA", "URU"],
  ["G", 16, "07:00", "Los Angeles",   "IRN", "NZL"],
  ["I", 17, "01:00", "New Jersey",    "FRA", "SEN"],
  ["I", 17, "04:00", "Boston",        "IRQ", "NOR"],
  ["J", 17, "01:00", "Kansas City",   "ARG", "ALG"],
  ["J", 17, "10:00", "San Francisco", "AUT", "JOR"],
  ["K", 17, "23:00", "Houston",       "POR", "CGO"],
  ["L", 18, "02:00", "Dallas",        "ENG", "CRO"],
  ["L", 18, "05:00", "Toronto",       "GHA", "PAN"],
  ["K", 18, "08:00", "Mexico City",   "UZB", "COL"],
  ["A", 18, "22:00", "Atlanta",       "CZE", "RSA"],
  ["B", 19, "01:00", "Los Angeles",   "SUI", "BIH"],
  ["B", 19, "04:00", "Vancouver",     "CAN", "QAT"],
  ["A", 19, "07:00", "Guadalajara",   "MEX", "KOR"],
  ["D", 20, "01:00", "Seattle",       "USA", "AUS"],
  ["C", 20, "04:00", "Boston",        "SCO", "MAR"],
  ["C", 20, "06:30", "Philadelphia",  "BRA", "HAI"],
  ["D", 20, "09:00", "San Francisco", "TUR", "PAR"],
  ["F", 20, "23:00", "Houston",       "NED", "SWE"],
  ["E", 21, "02:00", "Toronto",       "GER", "CIV"],
  ["E", 21, "06:00", "Kansas City",   "ECU", "CUW"],
  ["F", 21, "10:00", "Monterrey",     "TUN", "JPN"],
  ["H", 21, "22:00", "Atlanta",       "ESP", "KSA"],
  ["G", 22, "01:00", "Los Angeles",   "BEL", "IRN"],
  ["H", 22, "04:00", "Miami",         "URU", "CPV"],
  ["G", 22, "07:00", "Vancouver",     "NZL", "EGY"],
  ["J", 22, "23:00", "Dallas",        "ARG", "AUT"],
  ["I", 23, "01:00", "Philadelphia",  "FRA", "IRQ"],
  ["I", 23, "06:00", "New Jersey",    "NOR", "SEN"],
  ["J", 23, "09:00", "San Francisco", "JOR", "ALG"],
  ["K", 23, "23:00", "Houston",       "POR", "UZB"],
  ["L", 24, "02:00", "Boston",        "ENG", "GHA"],
  ["L", 24, "05:00", "Toronto",       "PAN", "CRO"],
  ["K", 24, "08:00", "Guadalajara",   "COL", "CGO"],
  ["B", 25, "01:00", "Vancouver",     "SUI", "CAN"],
  ["B", 25, "01:00", "Seattle",       "BIH", "QAT"],
  ["C", 25, "04:00", "Atlanta",       "MAR", "HAI"],
  ["C", 25, "04:00", "Miami",         "SCO", "BRA"],
  ["A", 25, "07:00", "Monterrey",     "RSA", "KOR"],
  ["A", 25, "07:00", "Mexico City",   "CZE", "MEX"],
  ["E", 26, "02:00", "Philadelphia",  "CUW", "CIV"],
  ["E", 26, "02:00", "New Jersey",    "ECU", "GER"],
  ["F", 26, "05:00", "Kansas City",   "TUN", "NED"],
  ["F", 26, "05:00", "Dallas",        "JPN", "SWE"],
  ["D", 26, "08:00", "Los Angeles",   "TUR", "USA"],
  ["D", 26, "08:00", "San Francisco", "PAR", "AUS"],
  ["I", 27, "01:00", "Boston",        "NOR", "FRA"],
  ["I", 27, "01:00", "Toronto",       "SEN", "IRQ"],
  ["H", 27, "06:00", "Houston",       "CPV", "KSA"],
  ["H", 27, "06:00", "Guadalajara",   "URU", "ESP"],
  ["G", 27, "09:00", "Vancouver",     "NZL", "BEL"],
  ["G", 27, "09:00", "Seattle",       "EGY", "IRN"],
  ["L", 28, "03:00", "New Jersey",    "PAN", "ENG"],
  ["L", 28, "03:00", "Philadelphia",  "CRO", "GHA"],
  ["K", 28, "05:30", "Miami",         "COL", "POR"],
  ["K", 28, "05:30", "Atlanta",       "CGO", "UZB"],
  ["J", 28, "08:00", "Kansas City",   "ALG", "AUT"],
  ["J", 28, "08:00", "Dallas",        "JOR", "ARG"],
];

export const FIXTURES: Fixture[] = RAW_FIXTURES.map(
  ([group, day, time, venue, home, away], i) => ({
    id: `m-${String(i + 1).padStart(2, "0")}`,
    group,
    date: `2026-06-${String(day).padStart(2, "0")}`,
    time,
    venue,
    homeCode: home,
    awayCode: away,
  }),
);

/* -------------------------------------------------------------------------- */
/*  DERIVED / META                                                             */
/* -------------------------------------------------------------------------- */

export const TOURNAMENT = {
  name: "FIFA World Cup 2026",
  hosts: "United States • Canada • Mexico",
  /** First match: Mexico vs South Africa, 12 June 2026 01:00 (UTC+6). */
  kickoff: new Date("2026-06-12T01:00:00+06:00"),
  finalLabel: "19 July 2026",
};

export const STATS = {
  teams: TEAMS.length,
  groups: GROUPS.length,
  matches: FIXTURES.length,
  hostNations: 3,
};

export const HOST_COUNTRIES = [
  {
    name: "United States",
    iso: "US",
    flag: isoToFlag("US"),
    cities: 11,
    venue: "MetLife Stadium",
    blurb: "Hosting the Final and the lion's share of the knockout drama.",
  },
  {
    name: "Canada",
    iso: "CA",
    flag: isoToFlag("CA"),
    cities: 2,
    venue: "BMO Field",
    blurb: "Toronto & Vancouver welcome the world for the first time.",
  },
  {
    name: "Mexico",
    iso: "MX",
    flag: isoToFlag("MX"),
    cities: 3,
    venue: "Estadio Azteca",
    blurb: "The Azteca becomes the first stadium to host three World Cups.",
  },
];

export const FORMAT_PHASES: { phase: string; teams: number; note: string }[] = [
  { phase: "Group Stage", teams: 48, note: "12 groups of 4 • 72 matches" },
  { phase: "Round of 32", teams: 32, note: "Top 2 + best 3rd places advance" },
  { phase: "Round of 16", teams: 16, note: "Single-elimination begins" },
  { phase: "Quarter Final", teams: 8, note: "The final eight" },
  { phase: "Semi Final", teams: 4, note: "One step from glory" },
  { phase: "Final", teams: 2, note: "Champions crowned • 19 July" },
];

/* Convenience selectors ----------------------------------------------------- */

export function fixturesByGroup(group: GroupId): Fixture[] {
  return FIXTURES.filter((f) => f.group === group);
}

export function fixturesByTeam(code: string): Fixture[] {
  return FIXTURES.filter((f) => f.homeCode === code || f.awayCode === code);
}

export const ALL_DATES: string[] = Array.from(
  new Set(FIXTURES.map((f) => f.date)),
).sort();
