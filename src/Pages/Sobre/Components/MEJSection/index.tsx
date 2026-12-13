import React from "react";
import SeloEJ from "../../../../Assets/SobreNos/selo-ej.png";

const MEJSection: React.FC = () => {
  return (
    <section aria-label="Movimento Empresa Júnior" className="w-full py-20 desktop:py-24 bg-primary border-y-[6px] border-black">
      <div className="max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop text-center">
        <h2 className="text-base desktop:text-xl font-black uppercase text-serra-orange-light tracking-widest mb-4">
          Movimento Empresa Júnior
        </h2>
        <h3 className="text-[28px] desktop:text-[40px] font-black uppercase text-white mb-8 border-y-[6px] border-secondary-container py-4 leading-[1.1] tracking-tighter">
          A Inovação da Universidade.
          <br />
          O Rigor e a Segurança de uma Empresa Federada.
        </h3>
        <p className="text-lg desktop:text-xl font-bold text-white max-w-3xl mx-auto leading-relaxed mb-10">
          Sabemos que o mercado industrial e tecnológico exige maturidade. Por
          isso, não somos apenas um grupo de estudantes: somos uma empresa
          júnior oficialmente federada à Rio Junior.
        </p>

        <div className="flex justify-center">
          <div className="bg-white p-3 border-[6px] border-black shadow-brutalist-heavy rotate-2">
            <img
              src={SeloEJ}
              alt="Selo de Empresa Júnior federada"
              className="w-32 h-32 desktop:w-40 desktop:h-40 object-contain block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MEJSection;
