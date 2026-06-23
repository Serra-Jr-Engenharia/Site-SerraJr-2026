import React, { useState } from "react";
import Membros from "../../../../Assets/SobreNos/membros-1.webp";
import Membros2 from "../../../../Assets/SobreNos/membros-2.webp";
import Membros3 from "../../../../Assets/SobreNos/membros-3.jpeg";
import ImageModal from "../../../../Components/ImageModal";

import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./swiper.css";

interface HistoriaItem {
  id: number;
  texto: string;
  image: string;
  caption: string;
}

const Historia: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const content: HistoriaItem[] = [
    {
      id: 1,
      texto:
        "A Serra Jr. Engenharia, é uma Empresa Júnior vinculada ao Instituto Politécnico da Universidade do Estado do Rio de Janeiro, localizada em Nova Friburgo. Tem como escopo a prestação de serviços como prototipagem, automação, desenho técnico industrial, projeto e manutenção de equipamentos e o desenvolvimento de websites e sistemas web.",
      image: Membros3,
      caption: "Time de 2026",
    },
    {
      id: 2,
      texto:
        "Tem como membros alunos dos cursos de Engenharia Mecânica e de Computação atuando em regime de voluntariado, determinados a adquirir experiência colocando seus conhecimentos em prática, com o objetivo de trazer inovação e excelência ao mercado. Além disso, conta com o suporte e orientação dos professores doutores e técnicos da instituição.",
      image: Membros2,
      caption: "Time de 2024",
    },
    {
      id: 3,
      texto:
        "O faturamento é integralmente destinado à manutenção financeira da empresa e para o desenvolvimento técnico e intelectual de seus membros, com cursos, treinamentos ou outras oportunidades que contribuam para a capacitação profissional, além das vivências experienciadas na Universidade.",
      image: Membros,
      caption: "Time de 2023",
    },
  ];

  return (
    <section aria-label="Nossa história" className="w-full max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop my-20 min-[1101px]:my-24 flex flex-col items-center">
      <h2 className="bg-tertiary-fixed text-black font-black text-base min-[1101px]:text-xl uppercase tracking-wider py-2 px-5 border-4 border-black shadow-brutalist-2 rotate-1 mb-10">
        Nossa História
      </h2>

      <div className="w-full bg-black border-[6px] border-black shadow-brutalist-heavy">
        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          aria-label="Carrossel com a história da Serra Jr."
          className="w-full"
        >
          {content.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex items-center justify-center gap-8 w-full p-8 min-[1101px]:p-12 max-[1100px]:flex-col-reverse max-[1100px]:gap-6">
                <p className="text-lg min-[1101px]:text-xl font-bold text-justify w-[420px] shrink-0 text-white max-[1100px]:w-full leading-relaxed">
                  {item.texto}
                </p>
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(item.image)}
                    aria-label={`Ampliar foto — ${item.caption}`}
                    className="p-0 m-0 border-0 bg-transparent cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={`Equipe da Serra Jr. — ${item.caption}`}
                      className="w-[420px] h-[310px] object-cover border-4 border-black max-[1100px]:w-full max-[1100px]:h-auto max-[1100px]:max-h-[260px] cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  </button>
                  <span className="bg-secondary-fixed-dim text-black font-black text-xs uppercase tracking-widest px-3 py-1 border-2 border-black">
                    {item.caption}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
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
