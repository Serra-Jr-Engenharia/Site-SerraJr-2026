import Banner from "./Components/Banner";
import Slider from "../../Components/Slider";
import { useNavigate } from "react-router-dom";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';
import image51 from "../../Assets/SerraLab/Group 51.svg";
import image50 from "../../Assets/SerraLab/Group 50.svg";
import image49 from "../../Assets/SerraLab/Group 49.svg";
import image48 from "../../Assets/SerraLab/Group 48.svg";
import image47 from "../../Assets/SerraLab/Group 47.svg";
import image46 from "../../Assets/SerraLab/Group 46.svg";
import image45 from "../../Assets/SerraLab/Group 45.svg";
import seta2 from "../../Assets/SerraLab/seta.svg";
import { useState } from "react";
import image from "../../Assets/SerraLab/group30.jpeg";
import image2 from "../../Assets/SerraLab/group31.jpeg";
import image3 from "../../Assets/SerraLab/group32.jpeg";

const cardsData4 = [
  {
    title: "Prototipagem",
    img: image45,
    description:
      "Criação de protótipos e peças personalizadas usando impressoras 3D e fabricação de componentes específicos.",
  },
  {
    title: "Estamparia",
    img: image46,
    description: "Estampagem de camisas e criação de materiais personalizados.",
  },
  {
    title: "Automação e Robótica",
    img: image47,
    description:
      "Desenvolvimento de sistemas automatizados e montagem de robôs.",
  },
  {
    title: "Manufatura Mecânica",
    img: image48,
    description:
      "Fabricação de peças usinadas com torno mecânico e operações de furação e corte.",
  },
  {
    title: "Eletrônica e soldagem",
    img: image49,
    description:
      "Prototipagem e montagem de circuitos eletrônicos e soldagem de componentes.",
  },
  {
    title: "Design e Desenvolvimento de Produtos",
    img: image50,
    description:
      "Criação de desenhos técnicos e modelos 3D, desenvolvimento de projetos de equipamentos.",
  },
  {
    title: "Corte e Gravação",
    img: image51,
    description:
      "Precisão no corte de diversos materiais utilizando máquinas CNC e produção de adesivos personalizados.",
  },
];

const cardImagesData = [
  {
    id: 1,
    image: image,
    text: "O Serra Lab é um espaço de inovação e criatividade, onde estudantes e profissionais podem desenvolver projetos em diversas áreas, como eletrônica, mecânica, design e muito mais.",
  },
  {
    id: 2,
    image: image2,
    text: "Ele oferece ferramentas avançadas, como impressoras 3D, cortadoras CNC e equipamentos de prototipagem, possibilitando a criação de soluções personalizadas. ",
  },
  {
    id: 3,
    image: image3,
    text: "O objetivo do SerraLab é promover a inovação, a fabricação digital e a colaboração, aproximando o meio acadêmico de empreendedores, profissionais criativos e a comunidade em geral.",
  },
];

const SerraLab: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [hoveredBtn, setHoveredBtn] = useState(false);
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/contatos");
  };

  return (
    <div
      className="text-white flex flex-col justify-center items-center"
      style={{
        background: 'linear-gradient(to right bottom, rgba(4, 173, 215, 0.1) 42%, rgba(253, 99, 0, 0.1) 70%)'
      }}
    >
      <Banner />
      <GearsBackground />

      <div className="flex justify-center items-center w-full">
        <h2 className="text-[2.5rem] font-bold italic text-center relative inline-block text-serra-dark mx-auto after:content-[''] after:block after:h-1 after:bg-gradient-to-r after:from-serra-slate after:to-serra-navy max-[768px]:text-[2rem] max-[768px]:text-center">
          O QUE É O SERRA LAB ?
        </h2>
      </div>

      <div className="flex self-auto h-full justify-center gap-20 p-5 flex-wrap mt-8 mb-8 max-[768px]:gap-5">
        {cardImagesData.map((test) => (
          <div
            key={test.id}
            onMouseEnter={() => setHovered(test.id)}
            onMouseLeave={() => setHovered(null)}
            className="w-[350px] h-[450px] rounded-[10px] shadow-md bg-black/50 relative transition-all duration-[400ms] hover:scale-105 max-[768px]:w-[300px] max-[768px]:h-[400px]"
            style={{
              filter:
                hovered !== null && hovered !== test.id ? "blur(1px)" : "none",
            }}
          >
            <img className="absolute rounded-[10px] object-cover w-full h-full" src={test.image} alt="Grupo SerraLab" />
            <p className="rounded-[10px] absolute bottom-0 m-0 h-24 text-white italic font-bold text-sm text-center bg-gradient-to-t from-black/90 to-black/0">{test.text}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center w-full">
        <h2 className="text-[2.5rem] font-bold italic text-center relative inline-block text-serra-dark mx-auto after:content-[''] after:block after:h-1 after:bg-gradient-to-r after:from-serra-slate after:to-serra-navy max-[768px]:text-[2rem] max-[768px]:text-center">
          Carta de Serviços
        </h2>
      </div>

      <div className="flex flex-row justify-center items-center mb-24 gap-8 flex-wrap mt-8">
        {cardsData4.map((card, index) => (
          <div
            key={index}
            className="group w-[500px] h-[250px] bg-transparent rounded-[20px] shadow-lg transition-all duration-300 ease-in-out flex flex-col cursor-pointer relative hover:scale-[1.01] hover:bg-gradient-to-br hover:from-serra-dark hover:to-serra-navy pt-6 max-[768px]:w-[90%] max-[768px]:h-[250px]"
          >
            <div className="flex flex-row justify-start items-center mx-5">
              <img className="max-w-[17%]" src={card.img} alt={card.title} />
              <p className="text-black text-[1.6rem] font-bold ml-5 group-hover:text-white max-[768px]:text-[1.2rem]">{card.title}</p>
            </div>
            <div className="flex flex-row justify-start items-center mx-5">
              <img className="w-10 h-10 ml-5 max-[768px]:w-8 max-[768px]:h-8 max-[768px]:ml-2.5" src={seta2} alt="Seta direita" />
              <p className="text-justify text-gray-500 text-base ml-9 group-hover:text-white max-[768px]:ml-8">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-center items-center mb-24 text-center">
        <p className="text-serra-dark font-bold text-2xl mb-4 max-[768px]:text-2xl max-[768px]:text-center">
          Quer colocar seu projeto em prática?
        </p>
        <button
          onClick={handleButtonClick}
          onMouseEnter={() => setHoveredBtn(true)}
          onMouseLeave={() => setHoveredBtn(false)}
          className="px-8 py-2 rounded-[4rem] text-white text-2xl font-bold border-none cursor-pointer transition-all duration-300 ease-in-out"
          style={{
            background: hoveredBtn
              ? 'linear-gradient(90deg, rgba(30, 54, 78, 0.72), #1a3350, #000D1A)'
              : 'linear-gradient(90deg, rgba(0, 24, 48, 0.72), #001830, #000D1A)',
            transform: hoveredBtn ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          Entre em Contato
        </button>
      </div>

      <Slider />
    </div>
  );
};

export default SerraLab;
