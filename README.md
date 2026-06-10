# FIFA World Cup 2026 — Interactive Landing Page

A premium, fully-animated single-page experience for the FIFA World Cup 2026.
All content (48 teams, 12 groups, 72 group-stage fixtures, dates & kick-off
times) is **extracted from the supplied fixture poster** (`fifa.jpeg`) and lives
in `lib/data.ts` — the entire UI is generated from that data.

## Stack
- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (custom FIFA navy / gold / electric-blue theme)
- **Framer Motion** + **GSAP** (motion design)
- **Lenis** smooth scroll
- **Lucide** icons, **shadcn-style** UI primitives + **CVA**

## Sections
1. Hero — rotating trophy, parallax, floating particles, animated stats
2. Countdown — live flip-clock to the opener (Canada vs Bosnia, 10 Jun 2026)
3. Interactive Group Explorer — expand/collapse, reveals fixtures
4. Fixture Timeline — vertical timeline, filter by group / team
5. Fixture Search — real-time country search
6. Fixture Calendar — June 2026 grid, filter by group / country / date
7. Teams Showcase — animated cards for all 48 nations, group filter
8. Tournament Format — scroll-driven flow to the Final
9. Prediction — champion / runner-up / top scorer, saved to `localStorage`
10. Host Countries — USA · Canada · Mexico
11. Footer — giant wordmark, socials, smooth ending animation

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Data source
Group/fixture/time data in `lib/data.ts` mirrors the poster exactly. Times are
the Bangladesh Standard Time (UTC+6) values printed on the source image; the UI
displays them in 12-hour format. Edit `RAW_FIXTURES` / `RAW_TEAMS` to adjust.

> Fan-made project. Not affiliated with or endorsed by FIFA.
