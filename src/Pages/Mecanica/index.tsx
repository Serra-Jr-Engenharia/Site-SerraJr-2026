import React from "react";
import { useHashFocus } from "../../hooks/useHashFocus";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const Mecanica: React.FC = () => {
  useHashFocus("#servicos");

  return (
    <div aria-label="Mecânica" className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default Mecanica;
