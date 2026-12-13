import React, { useState } from "react";
import ImageModal from "../../../../Components/ImageModal";
import GridMotionLayer from "../../../../Components/GridMotionLayer";
import { useEvents } from "../../../../hooks/useSanityContent";

const Equipe: React.FC = () => {
  const { events } = useEvents();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (events.length === 0) return null;

  return (
    <section
      aria-label="Fotos de eventos"
      className="relative overflow-hidden w-full dot-grid-bg border-y-[6px] border-black py-20 desktop:py-24"
    >
      <GridMotionLayer variant="dots" />
      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop">
        <h2 className="bg-primary text-white font-black text-base desktop:text-xl uppercase tracking-wider py-2 px-5 border-4 border-black shadow-brutalist-2 -rotate-1 mx-auto w-fit">
          Eventos
        </h2>

        <div className="grid grid-cols-1 desktop:grid-cols-3 gap-8 mt-12">
          {events.map((item, index) => (
            <button
              key={item.id ?? `${item.caption}-${index}`}
              type="button"
              onClick={() => setSelectedImage(item.src)}
              aria-label={`Ampliar foto — ${item.caption}`}
              className={`relative ${item.rotation} border-[6px] border-black shadow-brutalist-3 bg-black overflow-visible aspect-[4/3] hover:rotate-0 hover:-translate-y-2 hover:shadow-brutalist-heavy transition-all cursor-pointer p-0 m-0`}
            >
              <div
                className={`washi-tape ${item.tapeColor}`}
                aria-hidden="true"
              />
              <img
                src={item.src}
                alt={`Equipe Serra Jr. no evento ${item.caption}`}
                loading="lazy"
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
