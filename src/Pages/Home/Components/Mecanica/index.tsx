import React from "react";
import { useNavigate } from "react-router-dom";
import Computador from "../../../../Assets/Home/monitor.png";
import ImageManutencao from '../../../../Assets/Home/manutencao.svg';
import ImageAutomacao from '../../../../Assets/Home/automacao.svg';
import ImageDesenho from '../../../../Assets/Home/desenho.svg';
import ImagePrototipagem from '../../../../Assets/Home/prototipagem.svg';

const Mecanica: React.FC = () => {
    const navigate = useNavigate();

    const handleButtonClick = () => {
        navigate("/Mecanica");
        };

    return(
        <div className="flex justify-center w-full">
            <div className="flex flex-col w-3/5 mx-2.5 max-[1100px]:w-4/5">
                <p className="text-4xl text-serra-dark font-extrabold my-5 max-[1100px]:text-center max-[1100px]:text-2xl">Projetos de Mecânica</p>
                <p className="text-gray-600 text-justify max-[1100px]:text-sm mb-8">Projeto e manutenção de equipamentos, elaboração de desenhos técnicos em CAD, desenvolvimentos de automação com tecnologias da indústria 4.0 e criação de protótipos de baixo custo com impressoras 3D e CNC.</p>

                <div className="flex flex-wrap w-full gap-5 max-[1100px]:justify-center">
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={ImageManutencao} className="w-12 h-12 mr-4" />
                        <span className="m-0">Projeto e Manutenção de Equipamentos</span>
                    </div>
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={ImageAutomacao} className="w-12 h-12 mr-4" />
                        <span className="m-0">Projetos de Automação</span>
                    </div>
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={ImageDesenho} className="w-12 h-12 mr-4" />
                        <span className="m-0">Desenho Técnico e Industrial</span>
                    </div>
                    <div className="flex items-center bg-white rounded-xl shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.2)] w-80 h-14 my-5 text-serra-dark px-4 max-[1100px]:w-full max-[1100px]:m-0">
                        <img src={ImagePrototipagem} className="w-12 h-12 mr-4" />
                        <span className="m-0">Prototipagem</span>
                    </div>
                </div>
                
                <button onClick={handleButtonClick} className="text-white bg-serra-dark border-none rounded-xl w-80 h-12 text-base mt-5 cursor-pointer transition-all duration-300 ease-in-out hover:bg-[linear-gradient(to_right_bottom,#bd3f01,rgb(255,161,114))] hover:scale-[1.01] active:scale-[0.98] max-[1100px]:w-full max-[1100px]:self-center">
                    Saiba Mais
                </button>
            </div>
            
            <div className="flex justify-center items-center max-[1100px]:hidden"> 
                <img src={Computador} className="w-72 h-96" />
            </div>
        </div>
    );
}

export default Mecanica;