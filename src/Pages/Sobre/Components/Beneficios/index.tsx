import React from "react";
import GridMotionLayer from "../../../../Components/GridMotionLayer";

interface BenefitCard {
  icon: string;
  label: string;
  title: string;
  text: React.ReactNode;
  headerColor: string;
  headerTextColor: string;
}

const CARDS: BenefitCard[] = [
  {
    icon: "gavel",
    label: "Segurança e Compliance",
    title: "Segurança Jurídica e Compliance",
    text: (
      <>
        Estar federado significa que fomos{" "}
        <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.2s" }}>100% auditados</span>.{" "}
        Nossa empresa cumpre todas as obrigações fiscais, trabalhistas e jurídicas.{" "}
        Emitimos{" "}
        <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.5s" }}>nota fiscal</span>{" "}
        e operamos sob os mesmos padrões de governança do mercado corporativo.
      </>
    ),
    headerColor: "bg-secondary-container",
    headerTextColor: "text-primary",
  },
  {
    icon: "verified",
    label: "Qualidade",
    title: "Qualidade Chancelada Por Especialistas",
    text: (
      <>
        Nossos projetos contam com a{" "}
        <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.2s" }}>orientação e validação direta</span>{" "}
        de{" "}
        <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.5s" }}>professores doutores e pesquisadores da UERJ</span>.{" "}
        É a teoria mais avançada aplicada na prática da sua empresa.
      </>
    ),
    headerColor: "bg-primary",
    headerTextColor: "text-white",
  },
  {
    icon: "payments",
    label: "Investimento",
    title: "O Melhor Custo-Benefício da Indústria",
    text: (
      <>
        Por sermos uma{" "}
        <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.2s" }}>associação civil sem fins lucrativos</span>,{" "}
        todo o valor investido é revertido na capacitação dos membros e na infraestrutura da universidade.{" "}
        Você recebe uma{" "}
        <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.5s" }}>solução de Engenharia 4.0</span>{" "}
        por uma{" "}
        <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.8s" }}>fração do preço</span>{" "}
        de uma consultoria tradicional.
      </>
    ),
    headerColor: "bg-primary-fixed",
    headerTextColor: "text-primary",
  },
];

const Beneficios: React.FC = () => {
  return (
    <section aria-label="Benefícios da federação" className="relative overflow-hidden w-full dot-grid-bg border-y-[6px] border-black py-20 desktop:py-24">
      <GridMotionLayer variant="dots" />
      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile desktop:px-margin-desktop">
      <div className="mb-12 desktop:mb-16">
        <h2 className="text-[28px] desktop:text-[40px] font-black uppercase text-black mb-6 max-w-4xl tracking-tighter leading-[0.95]">
          O Que a Nossa Federação Significa Para o Seu Projeto?
        </h2>
        <p className="text-lg desktop:text-xl font-bold text-black bg-white p-6 border-6 border-black shadow-brutalist-2 max-w-3xl leading-relaxed">
          Para nós, a federação é a{" "}
          <span className="highlight-marker highlight-blue" style={{ animationDelay: "0.2s" }}>validação de que operamos com excelência</span>.{" "}
          Para a sua empresa, é a{" "}
          <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.5s" }}>garantia</span>{" "}
          de que você está contratando uma{" "}
          <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.8s" }}>consultoria de ponta</span>,{" "}
          blindada por três grandes pilares:
        </p>
      </div>

      <div className="grid grid-cols-1 desktop:grid-cols-3 gap-8">
        {CARDS.map((card, i) => (
          <div
            key={i}
            className="bg-white border-6 border-black shadow-brutalist-3 flex flex-col overflow-hidden hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-heavy transition-all"
          >
            <div
              className={`${card.headerColor} ${card.headerTextColor} p-4 border-b-[6px] border-black flex items-center gap-2`}
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                {card.icon}
              </span>
              <h4 className="font-black text-sm uppercase tracking-wider">
                {card.label}
              </h4>
            </div>
            <div className="p-6 flex-grow">
              <h3 className="text-xl desktop:text-2xl font-black mb-4 uppercase text-black tracking-tight leading-tight">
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
