import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Projetos from "./Sections/Projetos";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const ManutencaoEquipamentos: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#projetos") {
      setTimeout(() => {
        const el = document.getElementById("projetos");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [location.hash]);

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

export default ManutencaoEquipamentos;
