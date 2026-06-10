import React from 'react'
import Img from '../../../../Assets/SerraLab/SerraLab 1.png'
import TypeWriterEffect from '../TypeWriterEffect/index';
import background from '../../../../Assets/Global/bannerOnda3.png'


const Banner: React.FC = () =>{
    return(
        <div 
            className="flex flex-row justify-center items-start w-full h-[65vh] gap-[300px] bg-cover bg-bottom bg-no-repeat max-[850px]:flex-col max-[850px]:justify-start max-[850px]:items-center max-[850px]:h-[80vh] max-[850px]:gap-[10px]"
            style={{backgroundImage: `url(${background})`}}
        >
            <div className="flex flex-col items-center text-center w-[300px] mt-[50px] max-[850px]:text-[2.5rem] max-[850px]:text-center max-[850px]:m-0 max-[850px]:h-fit">
                <h1 className="text-white text-[3.44rem] font-['Poppins'] font-semibold m-0 mt-5 max-[850px]:m-0">Serra Lab</h1>
                <TypeWriterEffect/>
            </div>
            <img className="w-[300px] h-[300px] mt-[2%] max-[850px]:w-[250px] max-[850px]:h-[250px] max-[850px]:m-0" src={Img} />
        </div>
    )
}

export default Banner
