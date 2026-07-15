import React from 'react'
import Img from '../../../../Assets/Computacao/comp1.png'
import background from '../../../../Assets/Global/bannerOnda3.png'

const Banner: React.FC = () =>{
    return(
        <div
          className="bg-cover bg-bottom bg-no-repeat flex flex-row justify-center items-start w-full h-[65vh] max-md:flex-col max-md:justify-start max-md:items-center max-md:h-[80vh]"
          style={{ backgroundImage: `url(${background})` }}
        >
            <p className="text-[3.44rem] font-poppins font-semibold flex mt-[8%] ml-[5%] text-white max-md:text-[2.5rem] max-md:text-center max-md:m-0 max-md:h-fit">
                Engenharia da Computação
            </p>
            <img
                src={Img}
                alt="Ilustração representando Engenharia da Computação"
                className="w-[400px] h-[400px] mr-[5%] max-md:w-[300px] max-md:h-[300px] max-md:m-0"
            />
        </div>
    )
}

export default Banner