import { useState, useEffect } from "react";
import Banner from "./Components/Banner/index";
import Slider from "../../Components/Slider";
import { useNavigate } from "react-router-dom";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';
import image43 from "../../Assets/Mecanica/image 43.png";
import image44 from "../../Assets/Mecanica/image 44.png";
import image45 from "../../Assets/Mecanica/image 45.png";
import image46 from "../../Assets/Mecanica/image 46.png";
import seta1 from "../../Assets/Mecanica/seta laranja 4.png";
import seta2 from "../../Assets/Mecanica/seta laranja 4 - Copia.png";
import Python from '../../Assets/Mecanica/python.svg'
import SolidWorks from '../../Assets/Mecanica/solidworks.svg'
import Autocad from '../../Assets/Mecanica/autocad.svg'
import Arduino from '../../Assets/Mecanica/arduino.svg'

import CardP from "../../Components/CardP";
import Popup from "../../Components/PopUp";
import setaEsquerda from "../../Assets/esq.svg"
import setaDireita from "../../Assets/dir.svg"

const cardsData3 = [
  {
    title: "Projeto e Manutenção de Equipamentos",
    img: image46,
    description:
      "Desenvolvemos equipamentos personalizados para atender às demandas dos clientes. Nosso time analisa a fundo as necessidades, passando por todas as etapas do projeto: estudo detalhado, desenho técnico, criação de protótipos, execução e manutenção.",
  },
  {
    title: "Desenho Técnico e Industrial",
    img: image43,
    description:
      "Com auxílio de programas CAD, a Serra Jr oferece serviços de desenhos de peças e maquinários, em 2D e 3D, para dar vida ao conceito proposto pelo cliente seguindo todas as normas necessárias nesse processo tão significante de um projeto.",
  },
  {
    title: "Prototipagem",
    img: image45,
    description:
      "Desenvolvemos equipamentos personalizados para atender às demandas dos clientes. Nosso time analisa a fundo as necessidades, passando por todas as etapas do projeto: estudo detalhado, desenho técnico, criação de protótipos, execução e manutenção.",
  },
  {
    title: "Projetos de Automação",
    img: image44,
    description:
      "Com base na demanda do cliente, criamos projetos de automação e otimização de tarefas, focando no melhor aproveitamento do tempo. Utilizamos estudos detalhados e protótipos com microcontroladores, CLPs e tecnologias da Indústria 4.0.",
  },
];

import { mecanicaProjects as projectsData } from "../../data/projects";

const Mecanica: React.FC = () => {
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
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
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

  const selectedStyle = "optionB";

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
        <h2 className="text-4xl font-bold italic text-center text-serra-dark relative inline-block mx-auto after:content-[''] after:block after:h-1 after:bg-gradient-to-r after:from-serra-orange-dark after:via-serra-orange-dark after:to-serra-dark">
          Carta de serviços
        </h2>
      </div>

      <div className="relative flex flex-row justify-center items-center mb-24 gap-8 flex-wrap mt-8">
        {cardsData3.map((card, index) => (
          <div key={index} className="w-[500px] h-[400px] bg-transparent rounded-2xl shadow-lg transition-all duration-300 cursor-pointer relative group max-md:w-[400px] max-md:h-[350px] max-[500px]:w-[330px] max-[500px]:h-[340px] hover:bg-[linear-gradient(to_right_bottom,#bd3f01,#ffbd9d)] hover:scale-[1.01]">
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
                <img className="w-[42px] h-[42px] max-md:w-[32px] max-md:h-[32px]" src={seta1} alt="Seta esquerda" />
                <img className="w-[42px] h-[42px] max-md:w-[32px] max-md:h-[32px]" src={seta2} alt="Seta direita" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-6 mb-24 flex-wrap">
        <img className="w-[70px] h-[70px]" src={Python} alt="Python" />
        <img className="w-[70px] h-[70px]" src={SolidWorks} alt="SolidWorks" />
        <img className="w-[70px] h-[70px]" src={Autocad} alt="Autocad" />
        <img className="w-[70px] h-[70px]" src={Arduino} alt="Arduino" />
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
                    Math.max(0, itemsPerPage - (projectsData.length - startIndex))
                  )
                )
                .map((project, index) => (
                  <CardP
                    key={startIndex + index}
                    title={project.title}
                    img={project.img}
                    link={project.link || ""}
                    info={project.info}
                    members={project.members}
                    isExpanded={expandedCard === (startIndex + index) % projectsData.length}
                    onClick={() => handleCardClick((startIndex + index) % projectsData.length)}
                    onSaibaMais={() => setShowPopup(true)}
                    styleChoice={selectedStyle}
                    showTopRightImage={false}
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

      <div className="flex flex-col justify-center items-center mb-24 text-center">
        <p className="text-serra-dark font-bold text-2xl mb-4 max-md:text-xl max-md:text-center">
          Quer colocar seu projeto em prática?
        </p>
        <button onClick={handleButtonClick} className="bg-gradient-to-r from-serra-orange-light to-serra-orange-dark px-8 py-2 rounded-[4rem] text-white text-2xl font-bold no-underline transition-all duration-300 border-0 cursor-pointer hover:from-[rgba(255,189,157,0.85)] hover:to-[rgba(189,63,1,0.85)] hover:scale-105">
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

export default Mecanica;