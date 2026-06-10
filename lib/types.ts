export type GroupId =
  | "A" | "B" | "C" | "D" | "E" | "F"
  | "G" | "H" | "I" | "J" | "K" | "L";

export interface Team {
  /** 3-letter code as shown on the fixture poster */
  code: string;
  name: string;
  /** ISO region used to build the emoji flag */
  iso: string;
  flag: string;
  group: GroupId;
}

export interface Fixture {
  id: string;
  group: GroupId;
  /** ISO date string in 2026, e.g. "2026-06-12" */
  date: string;
  /** 24h time in Bangladesh Time (UTC+6) as printed on the poster */
  time: string;
  /** Human label exactly reflecting the poster (morning/dawn/night) */
  timeLabel: string;
  homeCode: string;
  awayCode: string;
}

export interface Group {
  id: GroupId;
  teams: string[]; // team codes
}

export type Phase =
  | "Group Stage"
  | "Round of 32"
  | "Round of 16"
  | "Quarter Final"
  | "Semi Final"
  | "Final";
