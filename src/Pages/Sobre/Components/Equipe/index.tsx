import React, { useState } from "react";

import CentralRio25 from "../../../../Assets/SobreNos/centralrio.jpeg";
import RJ7426 from "../../../../Assets/SobreNos/rj76.jpg";
import ONDE26 from "../../../../Assets/SobreNos/onde26.jpg";
import ImageModal from "../../../../Components/ImageModal";

interface TeamPhoto {
  src: string;
  caption: string;
  badgeColor: string;
}

const TEAM_PHOTOS: TeamPhoto[] = [
  {
    src: CentralRio25,
    caption: "CentralRio 2025",
    badgeColor: "bg-tertiary-fixed",
  },
  {
    src: RJ7426,
    caption: "RJ74º 2026",
    badgeColor: "bg-primary-fixed",
  },
  {
    src: ONDE26,
    caption: "ONDE 2026",
    badgeColor: "bg-secondary-fixed-dim",
  },
];

const Equipe: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section aria-label="Fotos de eventos" className="w-full max-w-7xl mx-auto my-20 min-[1101px]:my-24 px-margin-mobile min-[1101px]:px-margin-desktop">
      <h2 className="bg-primary-container text-white font-black text-base min-[1101px]:text-xl uppercase tracking-wider py-2 px-5 border-4 border-black shadow-brutalist-2 -rotate-1 mx-auto w-fit">
        Eventos
      </h2>

      <div className="grid grid-cols-1 min-[1101px]:grid-cols-3 gap-6 mt-12">
        {TEAM_PHOTOS.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setSelectedImage(item.src)}
            aria-label={`Ampliar foto — ${item.caption}`}
            className="relative border-[6px] border-black shadow-brutalist-3 bg-black overflow-hidden aspect-[4/3] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-heavy transition-all cursor-pointer p-0 m-0"
          >
            <img
              src={item.src}
              alt={`Equipe Serra Jr. no evento ${item.caption}`}
              className="w-full h-full object-cover block hover:opacity-90 transition-opacity"
            />
            <div
              className={`absolute bottom-0 left-0 ${item.badgeColor} text-black font-black text-sm uppercase tracking-wider px-4 py-2 border-t-[4px] border-r-[4px] border-black pointer-events-none`}
            >
              {item.caption}
            </div>
          </button>
        ))}
      </div>

      <ImageModal
        src={selectedImage ?? ""}
        alt="Foto ampliada do evento"
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};

export default Equipe;
