import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { MatchdayToday } from "@/components/sections/MatchdayToday";
import { Countdown } from "@/components/sections/Countdown";
import { GroupExplorer } from "@/components/sections/GroupExplorer";
import { FixtureTimeline } from "@/components/sections/FixtureTimeline";
import { FixtureSearch } from "@/components/sections/FixtureSearch";
import { FixtureCalendar } from "@/components/sections/FixtureCalendar";
import { TeamsShowcase } from "@/components/sections/TeamsShowcase";
import { TournamentFormat } from "@/components/sections/TournamentFormat";
import { Prediction } from "@/components/sections/Prediction";
import { HostCountries } from "@/components/sections/HostCountries";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <MatchdayToday />
        <Countdown />
        <GroupExplorer />
        <FixtureTimeline />
        <FixtureSearch />
        <FixtureCalendar />
        <TeamsShowcase />
        <TournamentFormat />
        <Prediction />
        <HostCountries />
      </main>
      <Footer />
    </>
  );
}
