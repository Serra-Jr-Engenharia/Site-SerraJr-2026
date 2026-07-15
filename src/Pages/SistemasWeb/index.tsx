import React from "react";
import { useHashFocus } from "../../hooks/useHashFocus";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Projetos from "./Sections/Projetos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const SistemasWeb: React.FC = () => {
  useHashFocus("#projetos");

  return (
    <div aria-label="Sistemas Web" className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Projetos />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default SistemasWeb;
