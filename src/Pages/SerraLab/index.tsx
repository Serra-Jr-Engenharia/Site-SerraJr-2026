import React from "react";
import { useHashFocus } from "../../hooks/useHashFocus";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Galeria from "./Sections/Galeria";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const SerraLab: React.FC = () => {
  useHashFocus("#servicos");

  return (
    <div aria-label="Serra Lab" className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Galeria />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default SerraLab;
