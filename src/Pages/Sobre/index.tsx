import React from "react";

import Historia from './Components/Historia/index'
import BrasilJuniorSection from './Components/BrasilJunior/index'
import Equipe from './Components/Equipe/index'
import Conquistas from './Components/Conquistas/index'
import Img from "../../Assets/SobreNos//SobreNos.png";

import valoresIcon from "../../Assets/SobreNos/valores.png";
import visaoIcon from "../../Assets/SobreNos/visao.png";
import missaoIcon from "../../Assets/SobreNos/missao.png";

import sobreForma from '../../Assets/SobreNos/SobreForma.svg'
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';

import Slider from '../../Components/Slider';
import background from "../../Assets/Global/bannerOnda2.png";

const DATA = [
  {
    icon: missaoIcon,
    alt: "Icones de missão",
    title: "Missão",
    text: "Promover o desenvolvimento e evolução dos acadêmicos para que sejam capazes de impactar e agregar valores às pessoas e empresas de Nova Friburgo e região, através de projetos mecânicos e de computação.",
  },
  {
    icon: visaoIcon,
    alt: "Icones de visão",
    title: "Visão",
    text: "Idealizar nossa empresa como exemplo em inovação e qualidade de serviços",
  },
  {
    icon: valoresIcon,
    alt: "Icones de valores",
    title: "Valores",
    text: (
      <ul>
        <li>Dedicação por excelência;</li>
        <li>Gestão segura;</li>
        <li>Impactar nossa era;</li>
        <li>Evolução constante;</li>
        <li>Responsabilidade com os clientes;</li>
      </ul>
    ),
  },
];

const Sobre: React.FC = () => {
  return (
    <>
      <div className="text-white flex flex-col justify-center items-center bg-[linear-gradient(to_right_bottom,rgba(4,173,215,0.1)_42%,rgba(253,99,0,0.1)_70%)]">
        <div
          className="bg-cover bg-bottom bg-no-repeat flex flex-row justify-around flex-wrap w-full h-[60vh] max-[800px]:flex-col max-[800px]:justify-start max-[800px]:items-center"
          style={{ backgroundImage: `url(${background})` }}
        >
          <img src={Img} className="w-[500px] h-[300px] mr-[5%] max-[850px]:w-[400px] max-[850px]:h-[250px] max-[400px]:w-[300px] max-[400px]:h-[200px]" />
          <h2 className="text-[55px] font-poppins font-semibold flex mt-[8%] text-white max-[400px]:text-[40px]">Sobre nós</h2>
        </div>
        <GearsBackground />

        <div className="flex flex-wrap justify-center rounded-[5%] gap-5 mx-5 my-24 shadow-[0px_4px_6px_rgba(0,0,0,0.1)] max-[1024px]:m-0 max-[1024px]:pt-8 max-[1024px]:pb-8">
          {DATA.map((card, index) => (
            <div key={index} className="w-[300px] h-[350px] p-4 bg-serra-dark rounded-[15px] max-[400px]:w-[300px] max-[400px]:h-auto">
              <div className="w-full">
                <img src={card.icon} alt={card.alt} style={{ width: "70px" }} />
              </div>
              <p className="text-white font-bold text-2xl">{card.title}</p>
              <div className="text-gray-400 text-justify">{card.text}</div>
            </div>
          ))}
        </div>

        <div className="w-full relative z-[-1]">
          <img src={sobreForma} alt="forma ilustracao" className="absolute right-0 top-[-300px] w-[150px] h-[400px] max-[1100px]:hidden" />
          <img src={sobreForma} alt="forma ilustracao" className="absolute top-[300px] left-0 w-[150px] h-[400px] rotateY-180 max-[1100px]:hidden" style={{ transform: 'rotateY(180deg)' }} />
        </div>

        <Historia />
        <BrasilJuniorSection />
        <Equipe />
        <Conquistas />
        <Slider />
      </div>
    </>
  );
};

export default Sobre;