
import Slider from "../../Components/Slider";
import Banner from "./Components/Banner/index";
import { useNavigate } from "react-router-dom";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';
import {
  Title,
  TitleContainer,
  Subtitle,
  SubtitleContainer,
  ContactSection,
  ContactText,
  ContactButton,
  Content,
  CardSpecialContainer,
  CardSpecial,
  TechContainer,
  TechIcon,
} from "./style";

import image44 from "../../Assets/Mecanica/image 44.png";
import Arduino from '../../Assets/Mecanica/arduino.svg';
import Python from '../../Assets/Mecanica/python.svg';

const AutomacaoIndustrial: React.FC = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/contatos");
  };

  const serviceCards = [
    {
      title: "Serviço Placeholder A",
      img: image44,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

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
        <TechIcon src={Arduino} alt="Arduino" />
        <TechIcon src={Python} alt="Python" />
      </TechContainer>

      <ContactSection>
        <ContactText>Quer colocar seu projeto em prática?</ContactText>
        <ContactButton onClick={handleButtonClick}>
          Entre em Contato
        </ContactButton>
      </ContactSection>

      <Slider />
    </Content>
  );
};

export default AutomacaoIndustrial;
