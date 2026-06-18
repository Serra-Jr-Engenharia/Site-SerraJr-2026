import React from "react";
import { useNavigate } from "react-router-dom";
import Celular from "../../../../Assets/Home/celular.png"
import Phone from "../../../../Assets/Home/phone.svg"
import Website from "../../../../Assets/Home/website.svg"
import WebSystem from "../../../../Assets/Home/webSystem.svg"


const Computacao: React.FC = () => {
    const navigate = useNavigate();
    
    const handleButtonClick = () => {
        navigate("/Computacao");
    };

    return(
        <div className="flex justify-center w-full max-[1100px]:m-0">
            <div className="mr-24 flex justify-center items-center max-[1100px]:hidden">
                <img src={Celular} className="w-72 h-96" />
            </div>
            <div className="flex flex-col w-3/5 mx-2.5 max-[1100px]:w-4/5">
                <p className="text-4xl text-serra-dark font-extrabold my-5 max-[1100px]:text-center max-[1100px]:text-2xl">Projetos de Computação</p>
                <p className="text-gray-600 text-justify max-[1100px]:text-sm mb-8">Desenvolvimento de sites, sistemas web e aplicativos personalizados, utilizando tecnologias modernas para impulsionar negócios e facilitar sua gestão.</p>
                <div className="flex flex-wrap w-full gap-5 max-[1100px]:justify-center">
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={Website} className="w-12 flex mr-2.5" /> Desenvolvimento de Websites
                    </div>
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={WebSystem} className="w-12 flex mr-2.5" /> Desenvolvimento de Sistemas Web
                    </div>
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={Phone} className="w-12 flex mr-2.5" />Desenvolvimento de Aplicativos
                    </div>
                </div>
                <button onClick={handleButtonClick} className="text-white bg-serra-dark border-none rounded-xl w-80 h-12 text-base mt-5 cursor-pointer transition-all duration-300 ease-in-out hover:bg-[linear-gradient(to_right_bottom,rgb(7,38,70),#04ADD7)] hover:scale-[1.01] active:scale-[0.98] max-[1100px]:w-full max-[1100px]:self-center">
                    Saiba Mais
                </button>
            </div>
        </div>
    )
}

export default Computacao;