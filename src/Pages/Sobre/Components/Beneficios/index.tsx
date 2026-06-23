import React from "react";

interface BenefitCard {
  icon: string;
  label: string;
  title: string;
  text: string;
  headerColor: string;
}

const CARDS: BenefitCard[] = [
  {
    icon: "gavel",
    label: "Segurança e Compliance",
    title: "Segurança Jurídica e Compliance",
    text: "Estar federado significa que fomos 100% auditados. Nossa empresa cumpre todas as obrigações fiscais, trabalhistas e jurídicas. Emitimos nota fiscal e operamos sob os mesmos padrões de governança do mercado corporativo.",
    headerColor: "bg-tertiary-fixed",
  },
  {
    icon: "verified",
    label: "Qualidade",
    title: "Qualidade Chancelada Por Especialistas",
    text: "Nossos projetos de mecânica e computação não são apenas desenvolvidos por mentes jovens e inovadoras; eles contam com a orientação e validação direta de professores doutores e pesquisadores da UERJ. É a teoria mais avançada aplicada na prática da sua empresa.",
    headerColor: "bg-primary-fixed",
  },
  {
    icon: "payments",
    label: "Investimento",
    title: "O Melhor Custo-Benefício da Indústria",
    text: "Por sermos uma associação civil sem fins lucrativos, todo o valor investido no seu projeto é revertido na capacitação dos nossos membros e na infraestrutura da universidade. Você recebe uma solução de Engenharia 4.0 de alto nível, por uma fração do preço de uma consultoria tradicional.",
    headerColor: "bg-secondary-fixed-dim",
  },
];

const Beneficios: React.FC = () => {
  return (
    <section aria-label="Benefícios da federação" className="w-full dot-grid-bg border-y-[6px] border-black py-20 min-[1101px]:py-24">
      <div className="max-w-7xl mx-auto px-margin-mobile min-[1101px]:px-margin-desktop">
      <div className="mb-12 min-[1101px]:mb-16">
        <h2 className="text-[28px] min-[1101px]:text-[40px] font-black uppercase text-black mb-6 max-w-4xl tracking-tighter leading-[0.95]">
          O Que a Nossa Federação Significa Para o Seu Projeto?
        </h2>
        <p className="text-lg min-[1101px]:text-xl font-bold text-black bg-white p-6 border-6 border-black shadow-brutalist-2 max-w-3xl leading-relaxed">
          Para nós, a federação é a validação de que operamos com excelência.
          Para a sua empresa, é a garantia de que você está contratando uma
          consultoria de ponta, blindada por três grandes pilares:
        </p>
      </div>

      <div className="grid grid-cols-1 min-[1101px]:grid-cols-3 gap-8">
        {CARDS.map((card, i) => (
          <div
            key={i}
            className="bg-white border-6 border-black shadow-brutalist-3 flex flex-col overflow-hidden hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-heavy transition-all"
          >
            <div
              className={`${card.headerColor} p-4 border-b-[6px] border-black flex items-center gap-2`}
            >
              <span className="material-symbols-outlined text-black text-2xl" aria-hidden="true">
                {card.icon}
              </span>
              <h4 className="font-black text-sm uppercase tracking-wider text-black">
                {card.label}
              </h4>
            </div>
            <div className="p-6 flex-grow">
              <h3 className="text-xl min-[1101px]:text-2xl font-black mb-4 uppercase text-black tracking-tight leading-tight">
                {card.title}
              </h3>
              <p className="text-base font-medium text-black leading-relaxed">
                {card.text}
              </p>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Beneficios;
