import React from "react";
import seloEj from "../../../../Assets/SobreNos/selo-ej.png";

const BrasilJuniorSection: React.FC = () => {
  return (
    <div className="flex items-center justify-center gap-12 px-14 py-16 bg-[linear-gradient(135deg,rgba(4,173,215,0.08)_0%,rgba(253,99,0,0.06)_100%)] border border-serra-cyan/20 rounded-2xl my-20 max-w-4xl w-[calc(100%-40px)] shadow-[0_8px_32px_rgba(0,0,0,0.15)] max-md:flex-col max-md:gap-8 max-md:px-6 max-md:py-10">
      <div className="flex items-center justify-center flex-shrink-0">
        <img src={seloEj} alt="Selo Brasil Júnior" className="w-40 h-auto max-w-full rounded-[10%] animate-[pulse-shadow_3s_ease-in-out_infinite] max-md:w-[80px]" />
      </div>
      <div className="flex flex-col gap-3.5">
        <h3 className="font-poppins text-3xl font-bold bg-gradient-to-r from-serra-cyan to-serra-orange bg-clip-text text-transparent m-0 max-md:text-2xl max-md:text-center">
          Brasil Júnior
        </h3>
        <p className="text-base text-gray-700 leading-relaxed m-0 max-md:text-[0.95rem] max-md:text-center">
          A Serra Jr é federada à Brasil Júnior, uma confederação de empresas juniores comprometida com a excelência, inovação e responsabilidade social. Esse selo representa nosso compromisso com os melhores padrões de qualidade e ética empresarial.
        </p>
      </div>
    </div>
  );
};

export default BrasilJuniorSection;