import React from "react";

import CentralRio25 from "../../../../Assets/SobreNos/centralrio.jpeg";
import RJ7426 from "../../../../Assets/SobreNos/rj76.jpg";
import ONDE26 from "../../../../Assets/SobreNos/onde26.jpg"

const TEAM_PHOTOS = [
  { src: CentralRio25, caption: "Equipe presente no CentralRio 2025" },
  { src: RJ7426, caption: "Equipe presente no RJ74º 2026" },
  { src: ONDE26, caption: "Equipe presente no ONDE 2026" },
];

const Equipe: React.FC = () => {
  return (
    <section className="w-full max-w-[1100px] mx-auto my-20 px-5 box-border">
      <div className="flex flex-col items-center mb-12">
        <h2 className="font-poppins text-2xl font-bold text-serra-dark m-0 mb-2.5 tracking-wider uppercase max-[600px]:text-xl">Eventos</h2>
        <div className="w-[60px] h-1 rounded bg-gradient-to-r from-serra-cyan to-serra-orange" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5 max-[600px]:grid-cols-1">
        {TEAM_PHOTOS.map((item, index) => (
          <div key={index} className="relative rounded-xl overflow-hidden bg-serra-dark shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 aspect-[4/3] hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(4,173,215,0.25)] hover:[&_img]:scale-105">
            <img src={item.src} alt={item.caption} className="w-full h-full object-cover block transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-serra-dark/85 via-serra-dark/20 to-transparent opacity-0 transition-opacity duration-300 flex items-end p-4 hover:opacity-100">
              <span className="font-poppins text-sm font-semibold text-white tracking-wide uppercase">{item.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Equipe;