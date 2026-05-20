import { useState, useEffect } from "react";
import Slider from "../../Components/Slider";
import Banner from "./Components/Banner/index";
import { useNavigate } from "react-router-dom";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';
import {
  Title,
  TitleContainer,
  Subtitle,
  SubtitleContainer,
  CardContent,
  CardSpecialContainer,
  CardSpecial,
  TechContainer,
  TechIcon,
  ContactSection,
  ContactText,
  ContactButton,
  Content,
  Card,
  CarouselButton,
  CarouselWrapper,
  CardContainer,
  Indicators,
  Indicator,
} from "./style";
import CardP from "../../Components/CardP";
import Popup from "../../Components/PopUp";

import http from "../../Assets/Computacao/http.png";
import notebook from "../../Assets/Computacao/notebook.png";
import HtmlIcon from "../../Assets/Computacao/html.svg";
import CssIcon from "../../Assets/Computacao/css.svg";
import JsIcon from "../../Assets/Computacao/javascript.svg";
import ReactIcon from "../../Assets/Computacao/react.svg";
import TsIcon from "../../Assets/Computacao/typescript.svg";

import setaEsquerda from "../../Assets/esq.svg";
import setaDireita from "../../Assets/dir.svg";

const DesenvolvimentoSoftware: React.FC = () => {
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

  const serviceCards = [
    {
      title: "Serviço Placeholder A",
      img: http,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Serviço Placeholder B",
      img: notebook,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  // Placeholder para projetos (usaremos lista vazia ou mock simples para manter o carrossel visível)
  const projectsData: any[] = [];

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
    <Content>
      <Banner />
      <GearsBackground />

      <TitleContainer>
        <Title>Carta de serviços</Title>
      </TitleContainer>

      <CardSpecialContainer>
        {serviceCards.map((card, index) => (
          <CardSpecial key={index}>
            <img src={card.img} alt={card.title} />
            <p className="title-card">{card.title}</p>
            <p className="description-card">{card.description}</p>
          </CardSpecial>
        ))}
      </CardSpecialContainer>

      <SubtitleContainer>
        <Subtitle>Tecnologias Utilizadas</Subtitle>
      </SubtitleContainer>

      <TechContainer>
        <TechIcon src={HtmlIcon} alt="HTML5" />
        <TechIcon src={CssIcon} alt="CSS3" />
        <TechIcon src={JsIcon} alt="JavaScript" />
        <TechIcon src={ReactIcon} alt="ReactJS" />
        <TechIcon src={TsIcon} alt="TypeScript" />
      </TechContainer>

      {projectsData.length > 0 && (
        <>
          <CarouselWrapper>
            <CarouselButton onClick={handlePrev}>
              <img src={setaEsquerda} alt="Anterior" />
            </CarouselButton>

            <CardContainer>
              <Card>
                <CardContent>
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
                </CardContent>
              </Card>
            </CardContainer>

            <CarouselButton onClick={handleNext}>
              <img src={setaDireita} alt="Próximo" />
            </CarouselButton>
          </CarouselWrapper>

          <Indicators>
            {projectsData.map((_, index) => (
              <Indicator key={index} active={index === startIndex} />
            ))}
          </Indicators>
        </>
      )}

      <ContactSection>
        <ContactText>Quer colocar seu projeto em prática?</ContactText>
        <ContactButton onClick={handleButtonClick}>
          Entre em Contato
        </ContactButton>
      </ContactSection>

      <Slider />

      {showPopup && expandedCard !== null && projectsData[expandedCard] && (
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
    </Content>
  );
};

export default DesenvolvimentoSoftware;
