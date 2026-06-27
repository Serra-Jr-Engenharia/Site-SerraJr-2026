import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Sections/Hero";
import Servicos from "./Sections/Servicos";
import Galeria from "./Sections/Galeria";
import StackMarquee from "./Sections/StackMarquee";
import CTA from "./Sections/CTA";

const SerraLab: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#servicos") {
      setTimeout(() => {
        const el = document.getElementById("servicos");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [location.hash]);

  return (
    <div className="bg-background text-black flex flex-col w-full">
      <Hero />
      <Servicos />
      <Galeria />
      <StackMarquee />
      <CTA />
    </div>
  );
};

export default SerraLab;
