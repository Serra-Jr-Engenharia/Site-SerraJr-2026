/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import Slider from "../../Components/Slider";
import Banner from "./Components/Banner/index";
import { useNavigate } from "react-router-dom";
import {
  Title,
  TitleContainer,
  Subtitle,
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
  SubtitleContainer,
} from "./style";
import CardP from "../../Components/CardP";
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
import setaEsquerda from "../../Assets/esq.png";
import setaDireita from "../../Assets/dir.png";

import { Tooltip } from "react-tooltip";

import { projectsData } from "./projectsData";

const Computacao: React.FC = () => {
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  const handleCardClick = (index: number) => {
    setExpandedCard(index === expandedCard ? null : index);
  };

  const handleNext = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1,
    );
  };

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
    <Content>
      <Banner />

      <TitleContainer>
        <Title>Carta de serviços</Title>
      </TitleContainer>

      {/* Card isolado centralizado na tela */}
      <CardSpecialContainer>
        {cardsData2.map((card, index) => (
          <CardSpecial key={index}>
            <img src={card.img} alt={card.title} />
            <p className="title-card">{card.title}</p>
            <p className="description-card">{card.description}</p>
            <img className="setinha" src={setinhal} alt="Seta esquerda" />
            <img className="setinha" src={setinhar} alt="Seta direita" />
          </CardSpecial>
        ))}
      </CardSpecialContainer>

      <SubtitleContainer>
        <Subtitle>Frontend</Subtitle>
      </SubtitleContainer>

      <TechContainer>
        <TechIcon
          src={HtmlIcon}
          alt="HTML5"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Linguagem de marcação para estruturar páginas web"
        />
        <TechIcon
          src={CssIcon}
          alt="CSS3"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Estilização e design de interfaces web"
        />
        <TechIcon
          src={JsIcon}
          alt="JavaScript"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Linguagem para interatividade e lógica no navegador"
        />
        <TechIcon
          src={ReactIcon}
          alt="ReactJS"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Biblioteca JavaScript para criar UIs reativas"
        />
        <TechIcon
          src={NextjsIcon}
          alt="NextJs"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Framework React com SSR e otimizações automáticas"
        />
        <TechIcon
          src={TsIcon}
          alt="TypeScript"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="JavaScript com tipagem estática e segurança"
        />
        <TechIcon
          src={Tailwind}
          alt="Tailwind"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Framework CSS utilitário para design rápido"
        />
        <TechIcon
          src={styledComponent}
          alt="StyledComponent"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="CSS-in-JS com componentes estilizados dinamicamente"
        />
      </TechContainer>

      <SubtitleContainer>
        <Subtitle>Backend</Subtitle>
      </SubtitleContainer>

      <TechContainer>
        <TechIcon
          src={NodeJs}
          alt="NodeJS"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Runtime JavaScript para backend e servidores"
        />
        <TechIcon
          src={TsIcon}
          alt="TypeScript"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="JavaScript com tipagem estática e segurança"
        />
        <TechIcon
          src={ZodIcon}
          alt="Zod"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="Validação de schemas em TypeScript"
        />
        <TechIcon
          src={PrismaIcon}
          alt="Prisma"
          data-tooltip-id="tech-tooltip"
          data-tooltip-content="ORM moderno para banco de dados"
        />
      </TechContainer>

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
                    description={project.description}
                    link={project.link}
                    info={project.info}
                    members={project.members}
                    isExpanded={expandedCard === startIndex + index}
                    onClick={() => handleCardClick(startIndex + index)}
                    styleChoice={selectedStyle}
                    showLinkButton={true}
                    showTopRightImage={true}
                  />
                ))}
            </CardContent>
          </Card>
        </CardContainer>

        <CarouselButton onClick={handleNext}>
          {" "}
          <img src={setaDireita} alt="Próximo" />
        </CarouselButton>
      </CarouselWrapper>

      <Indicators>
        {projectsData.map((_, index) => (
          <Indicator key={index} active={index === startIndex} />
        ))}
      </Indicators>

      <ContactSection>
        <ContactText>Quer colocar seu projeto em prática?</ContactText>

        <ContactButton onClick={handleButtonClick}>
          Entre em Contato
        </ContactButton>
      </ContactSection>

      <Slider />

      <Tooltip id="tech-tooltip" place="top" />
    </Content>
  );
};

export default Computacao;
