import React from 'react'
import Img from '../../../../Assets/Contact/imagemContato.png'
import background from "../../../../Assets/Global/bannerOnda3.png";

const Banner: React.FC = () => {
  return (
    <div
      className="bg-cover bg-bottom bg-no-repeat flex flex-row justify-around w-full h-[65vh] max-[950px]:flex-col max-[950px]:items-center max-[950px]:justify-start"
      style={{ backgroundImage: `url(${background})` }}
    >
      <p className="text-5xl font-['Poppins'] font-semibold m-0 mt-[100px] max-[600px]:text-[2rem] max-[600px]:mt-0">
        Entre em Contato
      </p>
      <img
        src={Img}
        className="w-[400px] h-[400px] max-[600px]:w-[350px] max-[600px]:h-[350px] max-[450px]:w-[250px] max-[450px]:h-[250px]"
      />
    </div>
  )
}

export default Banner
