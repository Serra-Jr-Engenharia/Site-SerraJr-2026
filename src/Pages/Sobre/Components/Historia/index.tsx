import React, { useState } from "react";
import Membros from "../../../../Assets/SobreNos/membros-1.webp";
import Membros2 from "../../../../Assets/SobreNos/membros-2.webp";
import Membros3 from "../../../../Assets/SobreNos/membros-3.jpeg";
import ImageModal from "../../../../Components/ImageModal";
import GridMotionLayer from "../../../../Components/GridMotionLayer";

interface HistoriaItem {
  id: number;
  texto: string;
  image: string;
  caption: string;
  rotation: string;
  bgColor: string;
  tapeColor: string;
}

const CARDS: HistoriaItem[] = [
  {
    id: 1,
    texto:
      "A Serra Jr. Engenharia, é uma Empresa Júnior vinculada ao Instituto Politécnico da Universidade do Estado do Rio de Janeiro, localizada em Nova Friburgo. Tem como escopo a prestação de serviços como prototipagem, automação, desenho técnico industrial, projeto e manutenção de equipamentos e o desenvolvimento de websites e sistemas web.",
    image: Membros3,
    caption: "Time de 2026",
    rotation: "-rotate-2",
    bgColor: "bg-white",
    tapeColor: "bg-secondary-container",
  },
  {
    id: 2,
    texto:
      "Tem como membros alunos dos cursos de Engenharia Mecânica e de Computação atuando em regime de voluntariado, determinados a adquirir experiência colocando seus conhecimentos em prática, com o objetivo de trazer inovação e excelência ao mercado. Além disso, conta com o suporte e orientação dos professores doutores e técnicos da instituição.",
    image: Membros2,
    caption: "Time de 2024",
    rotation: "rotate-1",
    bgColor: "bg-primary-fixed",
    tapeColor: "bg-primary",
  },
  {
    id: 3,
    texto:
      "O faturamento é integralmente destinado à manutenção financeira da empresa e para o desenvolvimento técnico e intelectual de seus membros, com cursos, treinamentos ou outras oportunidades que contribuam para a capacitação profissional, além das vivências experienciadas na Universidade.",
    image: Membros,
    caption: "Time de 2023",
    rotation: "-rotate-3",
    bgColor: "bg-secondary-fixed-dim",
    tapeColor: "bg-secondary-container",
  },
];

const Historia: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      aria-label="Nossa história"
      className="relative overflow-hidden w-full graph-paper-bg graph-paper-fade py-20 desktop:py-24"
    >
      <GridMotionLayer variant="graph" />
      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop">
        <h2 className="bg-secondary-container text-primary font-black text-base desktop:text-xl uppercase tracking-wider py-2 px-5 border-4 border-black shadow-brutalist-2 rotate-1 mb-10 desktop:mb-12 inline-block">
          Nossa História
        </h2>

        <div className="grid grid-cols-1 desktop:grid-cols-3 gap-10 desktop:gap-8">
          {CARDS.map((item) => (
            <div
              key={item.id}
              className={`relative ${item.bgColor} border-[6px] border-black shadow-brutalist-3 ${item.rotation} hover:rotate-0 hover:-translate-y-2 hover:shadow-brutalist-heavy transition-all p-5`}
            >
              <div
                className={`washi-tape ${item.tapeColor}`}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setSelectedImage(item.image)}
                aria-label={`Ampliar foto — ${item.caption}`}
                className="p-0 m-0 border-0 bg-transparent cursor-pointer block w-full mb-4"
              >
                <img
                  src={item.image}
                  alt={`Equipe da Serra Jr. — ${item.caption}`}
                  className="w-full aspect-4/3 object-cover border-4 border-black block hover:opacity-90 transition-opacity"
                />
              </button>

              <p className="text-sm desktop:text-base font-bold text-black leading-relaxed text-justify">
                {item.texto}
              </p>

              <div className="mt-4 bg-white border-2 border-black px-3 py-1.5 inline-block -rotate-1 shadow-brutalist-1">
                <span className="font-black text-xs uppercase tracking-widest text-black">
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        src={selectedImage ?? ""}
        alt="Foto ampliada da equipe Serra Jr."
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};

export default Historia;
