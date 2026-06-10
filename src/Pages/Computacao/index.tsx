/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import Slider from "../../Components/Slider";
import Banner from "./Components/Banner/index";
import { useNavigate } from "react-router-dom";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';
import CardP from "../../Components/CardP";
import Popup from "../../Components/PopUp";
import setinhal from "../../Assets/Computacao/setinhal.png";
import setinhar from "../../Assets/Computacao/setinhar.png";
import http from "../../Assets/Computacao/http.png";
import notebook from "../../Assets/Computacao/notebook.png";
import HtmlIcon from "../../Assets/Computacao/html.svg";
import CssIcon from "../../Assets/Computacao/css.svg";
import Tailwind from "../../Assets/Computacao/tailwind.svg";
import JsIcon from "../../Assets/Computacao/javascript.svg";
import TsIcon from "../../Assets/Computacao/typescript.svg";
import styledComponent from "../../Assets/Computacao/styledComponent.svg";
import ReactIcon from "../../Assets/Computacao/react.svg";
import NextjsIcon from "../../Assets/Computacao/nextjs.svg";
import NodeJs from "../../Assets/Computacao/node-js.svg";
import ZodIcon from "../../Assets/Computacao/zod.svg";
import PrismaIcon from "../../Assets/Computacao/prisma.svg";
import setaEsquerda from "../../Assets/esq.svg";
import setaDireita from "../../Assets/dir.svg";

import { computacaoProjects as projectsData } from "../../data/projects";

const Computacao: React.FC = () => {
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<number | null>(0);
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [showPopup, setShowPopup] = useState(false);

  const handleCardClick = (index: number) => {
    setExpandedCard(index === expandedCard ? null : index);
  };

  const handleNext = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
    setExpandedCard((prev) =>
      prev === null ? 0 : (prev + 1) % projectsData.length
    );
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1,
    );
    setExpandedCard((prev) =>
      prev === null ? 0 : prev === 0 ? projectsData.length - 1 : prev - 1
    );
  };

  const handlePopupPrev = () =>
    setExpandedCard((prev) => (prev === null ? 0 : (prev - 1 + projectsData.length) % projectsData.length));

  const handlePopupNext = () =>
    setExpandedCard((prev) => (prev === null ? 0 : (prev + 1) % projectsData.length));

  const handleButtonClick = () => {
    navigate("/contatos");
  };

  const selectedStyle = "optionA";

  const cardsData2 = [
    {
      title: "Desenvolvimento de Websites",
      img: http,
      description:
        "Desenvolvemos do zero um site pensado exclusivamente para atender as necessidades do seu negócio. Utilizamos das ferramentas mais modernas do mercado para criar uma solução única que irá alavancar a visibilidade do seu produto!",
    },
    {
      title: "Desenvolvimento de Sistemas Web",
      img: notebook,
      description:
        "Com auxílio das mais completas linguagens de programação, fornecemos aplicativos e sistemas próprios para a sua empresa que irão acelerar e auxiliar internamente no gerenciamento e desenvolvimento do seu negócio.",
    },
  ];

  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width <= 500) {
        setItemsPerPage(1);
      } else if (width <= 770) {
        setItemsPerPage(2);
      } else if (width <= 820) {
        setItemsPerPage(3);
      } else if (width <= 1030) {
        setItemsPerPage(4);
      } else {
        setItemsPerPage(6);
      }
    };

    updateItemsPerPage();

    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  return (
    <div className="text-white flex flex-col justify-center items-center bg-[linear-gradient(to_right_bottom,rgba(4,173,215,0.1)_42%,rgba(253,99,0,0.1)_70%)]">
      <Banner />
      <GearsBackground />

      <div className="flex justify-center items-center w-full">
        <h2 className="text-4xl font-bold italic text-center text-serra-dark relative inline-block mx-auto after:content-[''] after:block after:h-1 after:bg-gradient-to-r after:from-serra-cyan after:via-serra-cyan-dark after:to-serra-dark">
          Carta de serviços
        </h2>
      </div>

      <div className="relative flex flex-row justify-center items-center mb-24 gap-8 flex-wrap mt-8">
        {cardsData2.map((card, index) => (
          <div key={index} className="w-[500px] h-[400px] bg-transparent rounded-2xl shadow-lg transition-all duration-300 cursor-pointer relative group max-md:w-[400px] max-md:h-[350px] max-[500px]:w-[330px] max-[500px]:h-[340px] hover:bg-[linear-gradient(to_right_bottom,#000d1a,#04add7)] hover:scale-[1.01]">
            <div className="flex flex-col justify-between h-full p-8 max-md:p-4">
              <div className="flex items-start gap-5 max-md:gap-3">
                <img src={card.img} alt={card.title} className="w-auto max-w-[85px] rounded-[5px] max-md:max-w-[60px]" />
                <div className="flex flex-col gap-3">
                  <p className="text-black text-3xl font-bold group-hover:text-white max-md:text-2xl max-[500px]:text-xl">
                    {card.title}
                  </p>
                  <p className="text-justify text-gray-400 text-base group-hover:text-white max-[500px]:text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="flex gap-1 max-md:gap-0.5">
                <img className="w-[42px] h-[42px] max-md:w-[32px] max-md:h-[32px]" src={setinhal} alt="Seta esquerda" />
                <img className="w-[42px] h-[42px] max-md:w-[32px] max-md:h-[32px]" src={setinhar} alt="Seta direita" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center w-full mb-8">
        <h3 className="text-[1.8rem] font-bold italic text-center text-serra-dark relative inline-block mx-auto after:content-[''] after:block after:h-[3px] after:bg-gradient-to-r after:from-serra-cyan after:to-serra-cyan-dark">
          Frontend
        </h3>
      </div>

      <div className="flex justify-center items-center gap-6 mb-24 flex-wrap">
        <img className="w-[70px] h-[70px]" src={HtmlIcon} alt="HTML5" data-tooltip-id="tech-tooltip" data-tooltip-content="Linguagem de marcação para estruturar páginas web" />
        <img className="w-[70px] h-[70px]" src={CssIcon} alt="CSS3" data-tooltip-id="tech-tooltip" data-tooltip-content="Estilização e design de interfaces web" />
        <img className="w-[70px] h-[70px]" src={JsIcon} alt="JavaScript" data-tooltip-id="tech-tooltip" data-tooltip-content="Linguagem para interatividade e lógica no navegador" />
        <img className="w-[70px] h-[70px]" src={ReactIcon} alt="ReactJS" data-tooltip-id="tech-tooltip" data-tooltip-content="Biblioteca JavaScript para criar UIs reativas" />
        <img className="w-[70px] h-[70px]" src={NextjsIcon} alt="NextJs" data-tooltip-id="tech-tooltip" data-tooltip-content="Framework React com SSR e otimizações automáticas" />
        <img className="w-[70px] h-[70px]" src={TsIcon} alt="TypeScript" data-tooltip-id="tech-tooltip" data-tooltip-content="JavaScript com tipagem estática e segurança" />
        <img className="w-[70px] h-[70px]" src={Tailwind} alt="Tailwind" data-tooltip-id="tech-tooltip" data-tooltip-content="Framework CSS utilitário para design rápido" />
        <img className="w-[70px] h-[70px]" src={styledComponent} alt="StyledComponent" data-tooltip-id="tech-tooltip" data-tooltip-content="CSS-in-JS com componentes estilizados dinamicamente" />
      </div>

      <div className="flex justify-center items-center w-full mb-8">
        <h3 className="text-[1.8rem] font-bold italic text-center text-serra-dark relative inline-block mx-auto after:content-[''] after:block after:h-[3px] after:bg-gradient-to-r after:from-serra-cyan after:to-serra-cyan-dark">
          Backend
        </h3>
      </div>

      <div className="flex justify-center items-center gap-6 mb-24 flex-wrap">
        <img className="w-[70px] h-[70px]" src={NodeJs} alt="NodeJS" data-tooltip-id="tech-tooltip" data-tooltip-content="Runtime JavaScript para backend e servidores" />
        <img className="w-[70px] h-[70px]" src={TsIcon} alt="TypeScript" data-tooltip-id="tech-tooltip" data-tooltip-content="JavaScript com tipagem estática e segurança" />
        <img className="w-[70px] h-[70px]" src={ZodIcon} alt="Zod" data-tooltip-id="tech-tooltip" data-tooltip-content="Validação de schemas em TypeScript" />
        <img className="w-[70px] h-[70px]" src={PrismaIcon} alt="Prisma" data-tooltip-id="tech-tooltip" data-tooltip-content="ORM moderno para banco de dados" />
      </div>

      <div className="flex items-center justify-center mt-5 w-full">
        <button onClick={handlePrev} className="bg-transparent text-[#007bff] border-none text-3xl cursor-pointer relative z-10 transition-all duration-200 mx-[-50px] hover:text-[#0056b3] hover:scale-110 active:scale-90">
          <img src={setaEsquerda} alt="Anterior" />
        </button>

        <div className="flex overflow-hidden w-4/5 max-w-[1200px] justify-center">
          <div>
            <div className="flex gap-4 items-stretch flex-nowrap overflow-x-auto scrollbar-none">
              {projectsData
                .slice(startIndex, startIndex + itemsPerPage)
                .concat(
                  projectsData.slice(
                    0,
                    Math.max(
                      0,
                      itemsPerPage - (projectsData.length - startIndex),
                    ),
                  ),
                )
                .map((project, index) => (
                  <CardP
                    key={startIndex + index}
                    title={project.title}
                    img={project.img}
                    link={project.link}
                    info={project.info}
                    members={project.members}
                    isExpanded={expandedCard === (startIndex + index) % projectsData.length}
                    onClick={() => handleCardClick((startIndex + index) % projectsData.length)}
                    onSaibaMais={() => setShowPopup(true)}
                    styleChoice={selectedStyle}
                    showTopRightImage={true}
                    siteImage={project.siteImage}
                  />
                ))}
            </div>
          </div>
        </div>

        <button onClick={handleNext} className="bg-transparent text-[#007bff] border-none text-3xl cursor-pointer relative z-10 transition-all duration-200 mx-[-50px] hover:text-[#0056b3] hover:scale-110 active:scale-90">
          <img src={setaDireita} alt="Próximo" />
        </button>
      </div>

      <div className="flex justify-center my-12 gap-2">
        {projectsData.map((_, index) => (
          <span key={index} className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${index === startIndex ? 'bg-[#333]' : 'bg-[#bbb]'}`} />
        ))}
      </div>

      <div className="flex flex-col justify-center items-center mb-24">
        <p className="text-serra-dark font-bold text-2xl mb-4 max-md:text-xl max-md:text-center">
          Quer colocar seu projeto em prática?
        </p>
        <button onClick={handleButtonClick} className="bg-gradient-to-r from-serra-cyan via-serra-cyan-dark to-serra-dark px-8 py-2 rounded-[4rem] text-white text-2xl font-bold no-underline transition-all duration-300 border-0 cursor-pointer hover:from-serra-cyan/75 hover:via-[rgba(4,160,199,0.69)] hover:to-serra-dark/89 hover:scale-105">
          Entre em Contato
        </button>
      </div>

      <Slider />

      {showPopup && expandedCard !== null && (
        <Popup
          title={projectsData[expandedCard].title}
          img={projectsData[expandedCard].img}
          info={projectsData[expandedCard].info}
          members={projectsData[expandedCard].members}
          siteImage={projectsData[expandedCard].siteImage}
          onClose={() => setShowPopup(false)}
          onPrev={handlePopupPrev}
          onNext={handlePopupNext}
        />
      )}
    </div>
  );
};

export default Computacao;