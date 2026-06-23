import React from "react";

import HeroSection from "./Components/HeroSection";
import QuemSomos from "./Components/QuemSomos";
import Historia from "./Components/Historia";
import MEJSection from "./Components/MEJSection";
import Beneficios from "./Components/Beneficios";
import Cultura from "./Components/Cultura";
import Equipe from "./Components/Equipe";
import Slider from "../../Components/Slider";

const Sobre: React.FC = () => {
  return (
    <div className="bg-background text-black flex flex-col w-full">
      <HeroSection />
      <QuemSomos />
      <Historia />
      <MEJSection />
      <Beneficios />
      <Cultura />
      <Equipe />
      <Slider />
    </div>
  );
};

export default Sobre;
