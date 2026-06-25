import React from "react";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Projetos from "./Sections/Projetos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const Computacao: React.FC = () => {
  return (
    <div className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Projetos />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default Computacao;
