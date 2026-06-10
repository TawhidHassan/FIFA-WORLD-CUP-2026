import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Fixture } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "2026-06-12" -> { day: 12, weekday: "Fri", month: "Jun" } */
export function parseDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.getDate(),
    weekday: WEEKDAYS[d.getDay()],
    month: MONTHS[d.getMonth()].slice(0, 3),
    full: `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`,
    date: d,
  };
}

/** "01:00" -> "1:00 AM" */
export function to12h(time: string): string {
  const [hStr, m] = time.split(":");
  let h = parseInt(hStr, 10);
  const period = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m} ${period}`;
}

/** Absolute kickoff instant of a fixture (poster times are Bangladesh, UTC+6). */
export function fixtureKickoff(f: Fixture): Date {
  return new Date(`${f.date}T${f.time}:00+06:00`);
}

export { MONTHS, WEEKDAYS };
