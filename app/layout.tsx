import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { FIXTURES, TEAMS, TOURNAMENT, getTeam } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const SITE = "https://worldcup2026.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "FIFA World Cup 2026 — Fixtures, Groups & Countdown",
    template: "%s · FIFA World Cup 2026",
  },
  description:
    "The complete FIFA World Cup 2026 experience. Explore all 48 teams, 12 groups and 72 group-stage fixtures across the United States, Canada and Mexico — with a live countdown, interactive calendar and predictions.",
  keywords: [
    "FIFA World Cup 2026",
    "World Cup fixtures",
    "World Cup groups",
    "USA Canada Mexico 2026",
    "football schedule",
  ],
  authors: [{ name: "World Cup 2026" }],
  openGraph: {
    type: "website",
    url: SITE,
    title: "FIFA World Cup 2026 — Fixtures, Groups & Countdown",
    description:
      "48 teams. 12 groups. 72 fixtures. The premium interactive guide to the FIFA World Cup 2026 across USA, Canada & Mexico.",
    siteName: "FIFA World Cup 2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "FIFA World Cup 2026 — Fixtures, Groups & Countdown",
    description:
      "48 teams. 12 groups. 72 fixtures. The premium interactive guide to the FIFA World Cup 2026.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060f",
  width: "device-width",
  initialScale: 1,
};

function StructuredData() {
  const events = FIXTURES.slice(0, 24).map((f) => {
    const home = getTeam(f.homeCode);
    const away = getTeam(f.awayCode);
    return {
      "@type": "SportsEvent",
      name: `${home.name} vs ${away.name}`,
      startDate: `${f.date}T${f.time}:00+06:00`,
      eventStatus: "https://schema.org/EventScheduled",
      sport: "Football",
      competitor: [
        { "@type": "SportsTeam", name: home.name },
        { "@type": "SportsTeam", name: away.name },
      ],
      location: {
        "@type": "Place",
        name: "United States, Canada & Mexico",
      },
    };
  });

  const json = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: TOURNAMENT.name,
    description:
      "The 23rd FIFA World Cup, the first hosted by three nations and featuring 48 teams.",
    startDate: "2026-06-12",
    endDate: "2026-07-19",
    sport: "Football",
    organizer: { "@type": "Organization", name: "FIFA" },
    location: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Mexico" },
    ],
    subEvent: events,
    numberOfAthletes: TEAMS.length,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} dark`}>
      <body
        suppressHydrationWarning
        className="bg-navy-950 font-sans text-white antialiased"
      >
        <StructuredData />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
