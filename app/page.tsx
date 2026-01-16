import EventAgendaFooter from "@/components/EventAgendaFooter";
import FeaturedSpeakers from "@/components/FeaturedSpeakers";
import HeroSection from "@/components/HeroSection";
import RealExamples from "@/components/RealExamples";
import RsvpSection from "@/components/RsvpSection";
import WhatWeExplore from "@/components/WhatWeExplore";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <RsvpSection />
      <WhatWeExplore />
      <FeaturedSpeakers />
      <RealExamples/>
      <EventAgendaFooter/>
    </main>
  );
}
