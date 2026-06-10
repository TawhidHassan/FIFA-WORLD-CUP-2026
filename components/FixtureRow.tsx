import type { Fixture } from "@/lib/types";
import { getTeam } from "@/lib/data";
import { parseDate, to12h, cn } from "@/lib/utils";
import { TeamFlag } from "./TeamFlag";

export function FixtureRow({
  fixture,
  className,
}: {
  fixture: Fixture;
  className?: string;
}) {
  const home = getTeam(fixture.homeCode);
  const away = getTeam(fixture.awayCode);
  const d = parseDate(fixture.date);

  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3 transition-colors hover:border-gold/30 hover:bg-white/[0.06] sm:gap-4 sm:p-4",
        className,
      )}
    >
      {/* date chip */}
      <div className="flex w-12 shrink-0 flex-col items-center rounded-xl bg-navy-800/70 py-1.5 ring-1 ring-white/10 sm:w-14">
        <span className="text-[9px] font-semibold uppercase tracking-wide text-gold sm:text-[10px]">
          {d.month}
        </span>
        <span className="font-display text-xl leading-none sm:text-2xl">
          {d.day}
        </span>
      </div>

      {/* teams */}
      <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-right">
          <span className="truncate text-sm font-semibold sm:text-base">
            <span className="sm:hidden">{home.code}</span>
            <span className="hidden sm:inline">{home.name}</span>
          </span>
          <TeamFlag flag={home.flag} size="sm" />
        </div>
        <span className="shrink-0 rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-white/50 sm:px-2">
          VS
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <TeamFlag flag={away.flag} size="sm" />
          <span className="truncate text-sm font-semibold sm:text-base">
            <span className="sm:hidden">{away.code}</span>
            <span className="hidden sm:inline">{away.name}</span>
          </span>
        </div>
      </div>

      {/* time */}
      <div className="flex w-14 shrink-0 flex-col items-end sm:w-20">
        <span className="font-semibold text-electric-400 text-xs sm:text-sm">
          {to12h(fixture.time)}
        </span>
        <span className="hidden text-[10px] text-white/35 sm:block">
          Group {fixture.group}
        </span>
      </div>
    </div>
  );
}
