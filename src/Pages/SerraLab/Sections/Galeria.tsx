import React, { useState } from "react";
import image from "../../../Assets/SerraLab/group30.jpeg";
import image2 from "../../../Assets/SerraLab/group31.jpeg";
import image3 from "../../../Assets/SerraLab/group32.jpeg";
import ImageModal from "../../../Components/ImageModal";
import GridMotionLayer from "../../../Components/GridMotionLayer";

interface CardData {
  id: number;
  image: string;
  text: string;
  rotate: string;
}

const cardData: CardData[] = [
  {
    id: 1,
    image: image,
    text: "O Serra Lab é um espaço de inovação e criatividade, onde estudantes e profissionais podem desenvolver projetos em diversas áreas, como eletrônica, mecânica, design e muito mais.",
    rotate: "rotate-2",
  },
  {
    id: 2,
    image: image2,
    text: "Criado e estruturado integralmente com recursos provindos da FAPERJ, ele oferece ferramentas avançadas, como impressoras 3D, cortadoras CNC e equipamentos de prototipagem, possibilitando a criação de soluções personalizadas.",
    rotate: "-rotate-2",
  },
  {
    id: 3,
    image: image3,
    text: "O objetivo do SerraLab é promover a inovação, a fabricação digital e a colaboração, aproximando o meio acadêmico de empreendedores, profissionais criativos e a comunidade em geral.",
    rotate: "rotate-1",
  },
];

const Galeria: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-24 px-margin-mobile desktop:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg diagonal-stripe-bg opacity-40 z-0" />
      <GridMotionLayer variant="dots" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-[32px] desktop:text-[40px] font-black text-black uppercase mb-16 text-center">
          Conheça o{" "}
          <span className="bg-on-surface text-surface px-4 py-1 inline-block -rotate-1">
            Serra Lab
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-10">
          {cardData.map((card) => (
            <div
              key={card.id}
              className={`w-[340px] bg-background border-6 border-black shadow-brutalist-2 p-4 ${card.rotate} hover:rotate-0 transition-all duration-500`}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(card.image)}
                aria-label="Ampliar foto"
                className="p-0 m-0 border-0 bg-transparent cursor-pointer block w-full"
              >
                <div className="relative w-full h-[220px] overflow-hidden border-4 border-black">
                  <img
                    src={card.image}
                    alt={`Serra Lab — ${card.text.split(".")[0].toLowerCase()}`}
                    className="w-full h-full object-cover hover:opacity-85 transition-opacity"
                  />
                </div>
              </button>
              <div className="mt-4 px-1">
                <p className="text-sm text-on-surface-variant leading-relaxed font-mono">
                  {">"} {card.text}
                </p>
              </div>
              <div className="washi-tape bg-secondary-container" />
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        src={selectedImage ?? ""}
        alt="Foto ampliada do Serra Lab"
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};

export default Galeria;
