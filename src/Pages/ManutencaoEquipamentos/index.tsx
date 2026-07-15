import React from "react";
import { useHashFocus } from "../../hooks/useHashFocus";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Projetos from "./Sections/Projetos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const ManutencaoEquipamentos: React.FC = () => {
  useHashFocus("#projetos");

  return (
    <div aria-label="Manutenção de Equipamentos" className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Projetos />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default ManutencaoEquipamentos;
