import React from "react";
import { useHashFocus } from "../../hooks/useHashFocus";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Projetos from "./Sections/Projetos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const DesenhoTecnico: React.FC = () => {
  useHashFocus("#projetos");

  return (
    <div aria-label="Desenho Técnico" className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Projetos />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default DesenhoTecnico;
