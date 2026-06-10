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
/*  FIXTURES — 72 group-stage matches, exactly as printed on the poster.       */
/*  Times are Bangladesh Standard Time (UTC+6) as shown on the source image.   */
/* -------------------------------------------------------------------------- */

type RawFixture = [
  group: GroupId,
  day: number,
  time: string,
  label: string,
  home: string,
  away: string,
];

// prettier-ignore
const RAW_FIXTURES: RawFixture[] = [
  // GROUP A
  ["A", 12, "01:00", "রাত ১টা",   "MEX", "RSA"],
  ["A", 12, "08:00", "সকাল ৮টা",  "KOR", "CZE"],
  ["A", 18, "22:00", "রাত ১০টা",  "CZE", "RSA"],
  ["A", 19, "07:00", "সকাল ৭টা",  "MEX", "KOR"],
  ["A", 25, "07:00", "সকাল ৭টা",  "MEX", "CZE"],
  ["A", 25, "07:00", "সকাল ৭টা",  "KOR", "RSA"],
  // GROUP B
  ["B", 10, "01:00", "রাত ১টা",   "CAN", "BIH"],
  ["B", 14, "01:00", "রাত ১টা",   "QAT", "SUI"],
  ["B", 19, "01:00", "রাত ১টা",   "SUI", "BIH"],
  ["B", 19, "08:00", "ভোর ৮টা",   "CAN", "QAT"],
  ["B", 25, "01:00", "রাত ১টা",   "SUI", "CAN"],
  ["B", 25, "01:00", "রাত ১টা",   "BIH", "QAT"],
  // GROUP C
  ["C", 14, "04:00", "ভোর ৪টা",   "BRA", "MAR"],
  ["C", 14, "07:00", "সকাল ৭টা",  "HAI", "SCO"],
  ["C", 20, "04:00", "ভোর ৪টা",   "SCO", "MAR"],
  ["C", 20, "06:00", "সকাল ৬টা",  "BRA", "HAI"],
  ["C", 25, "04:00", "ভোর ৪টা",   "SCO", "BRA"],
  ["C", 25, "04:00", "ভোর ৪টা",   "MAR", "HAI"],
  // GROUP D
  ["D", 13, "07:00", "সকাল ৭টা",  "USA", "PAR"],
  ["D", 14, "10:00", "সকাল ১০টা", "AUS", "TUR"],
  ["D", 20, "01:00", "রাত ১টা",   "USA", "AUS"],
  ["D", 20, "09:00", "সকাল ৯টা",  "TUR", "PAR"],
  ["D", 26, "08:00", "সকাল ৮টা",  "USA", "TUR"],
  ["D", 26, "08:00", "সকাল ৮টা",  "PAR", "AUS"],
  // GROUP E
  ["E", 14, "23:00", "রাত ১১টা",  "GER", "CUW"],
  ["E", 15, "05:00", "ভোর ৫টা",   "CIV", "ECU"],
  ["E", 21, "01:00", "রাত ১টা",   "GER", "CIV"],
  ["E", 21, "06:00", "সকাল ৬টা",  "ECU", "CUW"],
  ["E", 26, "02:00", "রাত ২টা",   "ECU", "GER"],
  ["E", 26, "02:00", "রাত ২টা",   "CUW", "CIV"],
  // GROUP F
  ["F", 15, "02:00", "রাত ২টা",   "NED", "JPN"],
  ["F", 15, "08:00", "সকাল ৮টা",  "SWE", "TUN"],
  ["F", 20, "23:00", "রাত ১১টা",  "NED", "SWE"],
  ["F", 21, "10:00", "সকাল ১০টা", "TUN", "JPN"],
  ["F", 26, "05:00", "ভোর ৫টা",   "JPN", "SWE"],
  ["F", 26, "05:00", "ভোর ৫টা",   "TUN", "NED"],
  // GROUP G
  ["G", 16, "01:00", "রাত ১টা",   "BEL", "EGY"],
  ["G", 16, "07:00", "সকাল ৭টা",  "IRN", "NZL"],
  ["G", 22, "01:00", "রাত ১টা",   "BEL", "IRN"],
  ["G", 22, "07:00", "সকাল ৭টা",  "NZL", "EGY"],
  ["G", 27, "09:00", "সকাল ৯টা",  "NZL", "BEL"],
  ["G", 27, "09:00", "সকাল ৯টা",  "EGY", "IRN"],
  // GROUP H
  ["H", 15, "22:00", "রাত ১০টা",  "ESP", "CPV"],
  ["H", 16, "04:00", "ভোর ৪টা",   "KSA", "URU"],
  ["H", 21, "22:00", "রাত ১০টা",  "ESP", "KSA"],
  ["H", 22, "04:00", "ভোর ৪টা",   "URU", "CPV"],
  ["H", 27, "06:00", "সকাল ৬টা",  "URU", "ESP"],
  ["H", 27, "06:00", "সকাল ৬টা",  "CPV", "KSA"],
  // GROUP I
  ["I", 17, "01:00", "রাত ১টা",   "FRA", "SEN"],
  ["I", 17, "04:00", "ভোর ৪টা",   "IRQ", "NOR"],
  ["I", 23, "03:00", "রাত ৩টা",   "FRA", "IRQ"],
  ["I", 23, "06:00", "সকাল ৬টা",  "NOR", "SEN"],
  ["I", 27, "01:00", "রাত ১টা",   "NOR", "FRA"],
  ["I", 27, "01:00", "রাত ১টা",   "SEN", "IRQ"],
  // GROUP J
  ["J", 17, "07:00", "সকাল ৭টা",  "ARG", "ALG"],
  ["J", 17, "10:00", "সকাল ১০টা", "AUT", "JOR"],
  ["J", 23, "23:00", "রাত ১১টা",  "ARG", "AUT"],
  ["J", 23, "09:00", "সকাল ৯টা",  "JOR", "ALG"],
  ["J", 28, "08:00", "সকাল ৮টা",  "JOR", "ARG"],
  ["J", 28, "08:00", "সকাল ৮টা",  "ALG", "AUT"],
  // GROUP K
  ["K", 17, "23:00", "রাত ১১টা",  "POR", "CGO"],
  ["K", 18, "08:00", "সকাল ৮টা",  "UZB", "COL"],
  ["K", 23, "23:00", "রাত ১১টা",  "POR", "UZB"],
  ["K", 24, "08:00", "সকাল ৮টা",  "COL", "CGO"],
  ["K", 28, "05:00", "ভোর ৫টা",   "COL", "POR"],
  ["K", 28, "05:00", "ভোর ৫টা",   "CGO", "UZB"],
  // GROUP L
  ["L", 18, "02:00", "রাত ২টা",   "ENG", "CRO"],
  ["L", 18, "05:00", "ভোর ৫টা",   "GHA", "PAN"],
  ["L", 24, "05:00", "ভোর ৫টা",   "ENG", "PAN"],
  ["L", 24, "03:00", "রাত ৩টা",   "GHA", "CRO"],
  ["L", 28, "03:00", "রাত ৩টা",   "PAN", "ENG"],
  ["L", 28, "03:00", "রাত ৩টা",   "CRO", "GHA"],
];

export const FIXTURES: Fixture[] = RAW_FIXTURES.map(
  ([group, day, time, label, home, away], i) => ({
    id: `m-${String(i + 1).padStart(2, "0")}`,
    group,
    date: `2026-06-${String(day).padStart(2, "0")}`,
    time,
    timeLabel: label,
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
  /** First match on the poster: Canada vs Bosnia, 10 June 2026 01:00 (UTC+6). */
  kickoff: new Date("2026-06-10T01:00:00+06:00"),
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
