import { cn } from "@/lib/utils";

/**
 * Layered CSS football stadium:
 *  - night-arena ambient gradient
 *  - four floodlight banks + light beams
 *  - tiered crowd stands (dotted texture)
 *  - perspective grass pitch with mowed stripes + markings (centre circle, halfway line)
 */
export function StadiumBackground({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-navy-950", className)}>
      {/* arena ambient sky */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#12235a_0%,#0a1330_38%,#04060f_72%)]" />

      {/* floodlight banks */}
      {[8, 30, 70, 92].map((x, i) => (
        <div
          key={i}
          className="absolute top-[4%] h-2 w-16 -translate-x-1/2 rounded-full bg-white/90 blur-[2px]"
          style={{
            left: `${x}%`,
            boxShadow:
              "0 0 18px 6px rgba(255,255,255,0.85), 0 0 60px 18px rgba(120,170,255,0.45)",
          }}
        />
      ))}

      {/* light beams sweeping the pitch */}
      <div className="absolute left-1/2 top-0 h-[70%] w-[160vw] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_0deg,rgba(120,170,255,0.10)_22deg,transparent_46deg,rgba(255,255,255,0.06)_90deg,transparent_120deg,rgba(245,197,66,0.08)_150deg,transparent_180deg)] blur-2xl" />

      {/* crowd stands — curved dark band with seat speckle */}
      <div className="absolute inset-x-[-10%] top-[26%] h-[34%] rounded-[100%_100%_0_0] bg-[#070d22]/90">
        <div
          className="absolute inset-0 rounded-[100%_100%_0_0] opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.18) 0.6px, transparent 1px)",
            backgroundSize: "7px 7px",
          }}
        />
        {/* camera flashes */}
        <div className="absolute inset-0 rounded-[100%_100%_0_0] bg-[radial-gradient(circle_at_20%_60%,rgba(255,255,255,0.12),transparent_8%),radial-gradient(circle_at_72%_40%,rgba(255,255,255,0.1),transparent_6%),radial-gradient(circle_at_50%_70%,rgba(160,200,255,0.12),transparent_7%)]" />
      </div>
      {/* lower tier shadow line */}
      <div className="absolute inset-x-[-10%] top-[56%] h-px bg-white/10" />

      {/* ---------------- PITCH ---------------- */}
      <div className="absolute inset-x-[-25%] bottom-[-6%] h-[58%] [perspective:620px]">
        <div className="relative h-full w-full origin-bottom [transform:rotateX(66deg)]">
          {/* grass base */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e5a27] via-[#0c4d22] to-[#0a3d1b]" />
          {/* mowed vertical stripes */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_8%,transparent_8%,transparent_16%)]" />
          {/* depth shading */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

          {/* markings */}
          <div className="absolute inset-x-[18%] top-[10%] bottom-[6%] rounded-[6px] border-2 border-white/40" />
          {/* halfway line */}
          <div className="absolute left-[18%] right-[18%] top-1/2 h-0.5 -translate-y-1/2 bg-white/40" />
          {/* centre circle */}
          <div className="absolute left-1/2 top-1/2 h-[34%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/40" />
          {/* centre spot */}
          <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60" />
          {/* top penalty box */}
          <div className="absolute left-1/2 top-[10%] h-[16%] w-[40%] -translate-x-1/2 border-2 border-t-0 border-white/40" />
          {/* bottom penalty box */}
          <div className="absolute bottom-[6%] left-1/2 h-[16%] w-[40%] -translate-x-1/2 border-2 border-b-0 border-white/40" />
        </div>
      </div>

      {/* grass glow + vignette to keep hero text readable */}
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[radial-gradient(ellipse_at_50%_120%,rgba(46,200,110,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(4,6,15,0.55)_0%,rgba(4,6,15,0.2)_45%,transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-950 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
