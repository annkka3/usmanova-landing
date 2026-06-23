import { useCallback, useEffect, useState } from "react";
import { BonusABCase } from "./components/BonusABCase";
import { ExpertTrust } from "./components/ExpertTrust";
import { Hero } from "./components/Hero";
import { LeadForm } from "./components/LeadForm";
import { ProgramModal } from "./components/ProgramModal";
import { Programs } from "./components/Programs";
import { StickyCTA } from "./components/StickyCTA";
import { Program, programs } from "./data/programs";

function scrollToId(id: string) {
  const element = document.getElementById(id);

  if (!element) {
    return;
  }

  const top = element.getBoundingClientRect().top + window.scrollY - 12;
  const scrollRoot = document.scrollingElement ?? document.documentElement;

  scrollRoot.scrollTo({
    top,
    behavior: "smooth",
  });

  window.setTimeout(() => {
    const currentTop = element.getBoundingClientRect().top;

    if (Math.abs(currentTop - 12) > 96) {
      scrollRoot.scrollTop = top;
      document.body.scrollTop = top;
    }
  }, 650);
}

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  const scrollToPrograms = useCallback(() => scrollToId("programs"), []);
  const scrollToLeadForm = useCallback(() => scrollToId("lead-form"), []);
  const scrollToBonus = useCallback(() => scrollToId("bonus-ab"), []);

  useEffect(() => {
    const handleHashScroll = () => {
      const id = window.location.hash.replace("#", "");

      if (id === "programs" || id === "lead-form" || id === "bonus-ab") {
        window.setTimeout(() => scrollToId(id), 0);
      }
    };

    handleHashScroll();
    window.addEventListener("hashchange", handleHashScroll);

    return () => {
      window.removeEventListener("hashchange", handleHashScroll);
    };
  }, []);

  useEffect(() => {
    const updateStickyCTA = () => {
      if (window.innerWidth >= 768) {
        setShowStickyCTA(false);
        return;
      }

      const hero = document.querySelector(".hero");
      const programsElement = document.getElementById("programs");

      if (!hero || !programsElement) {
        setShowStickyCTA(false);
        return;
      }

      const heroBottom = hero.getBoundingClientRect().bottom;
      const programsTop = programsElement.getBoundingClientRect().top;

      setShowStickyCTA(
        heroBottom < window.innerHeight * 0.62 &&
          programsTop > window.innerHeight * 0.68,
      );
    };

    updateStickyCTA();
    window.addEventListener("scroll", updateStickyCTA, { passive: true });
    window.addEventListener("resize", updateStickyCTA);

    return () => {
      window.removeEventListener("scroll", updateStickyCTA);
      window.removeEventListener("resize", updateStickyCTA);
    };
  }, []);

  const handleChooseFromModal = () => {
    setSelectedProgram(null);
    window.setTimeout(scrollToLeadForm, 80);
  };

  return (
    <>
      <main>
        <Hero onChooseProgram={scrollToPrograms} />
        <ExpertTrust />
        <Programs programs={programs} onOpenProgram={setSelectedProgram} />
        <div className="bonus-jump" aria-label="Дополнительная A/B-гипотеза">
          <a href="#bonus-ab" onClick={scrollToBonus}>
            Смотреть A/B-гипотезу
          </a>
        </div>
        <LeadForm />
        <BonusABCase
          onScrollToLead={scrollToLeadForm}
          onScrollToPrograms={scrollToPrograms}
        />
      </main>
      <StickyCTA isVisible={showStickyCTA} onClick={scrollToPrograms} />
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onChoose={handleChooseFromModal}
      />
    </>
  );
}
