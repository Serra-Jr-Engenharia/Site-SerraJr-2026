import React from "react"
import Membros from '../../../../Assets/SobreNos/membros-3.jpeg'
import { useNavigate } from "react-router-dom";

const SobreNos: React.FC = () => {
    const navigate = useNavigate();

    const handleButtonClick = () => {
            navigate("/SobreNos"); 
    };
    
    return (
        <div className="flex justify-center items-center w-[1000px] h-[460px] m-5 gap-24 px-12 pt-12 pb-12 rounded-xl bg-serra-dark shadow-[0px_10px_10px_-10px_rgba(0,0,0,1)] max-[1100px]:gap-0 max-[1100px]:px-5 max-[1100px]:w-[90%] max-[1100px]:h-fit">
            <div className="flex flex-col h-full w-full max-[1100px]:w-full">
                <div className="flex flex-col items-start w-full">
                    <h1 className="text-4xl font-bold mx-auto max-[1100px]:text-lg">NOSSA HISTÓRIA</h1>
                    <hr className="m-0 w-full h-1 bg-gray-300 border-none" />
                </div>
                <p className="font-semibold text-base text-justify max-[1100px]:text-sm">
                A SERRA JR. ENGENHARIA, fundada em 2002 por alunos de Engenharia Mecânica e Engenharia da Computação do IPRJ/UERJ,
                busca promover a inserção dos estudantes no mercado empresarial. Após uma pausa em 2011 devido à tragédia climática
                em Nova Friburgo, retomou suas atividades em 2013 e hoje oferece soluções inovadoras em Engenharia para o mercado.
                </p>
                <button onClick={handleButtonClick} className="text-serra-dark bg-white border-none rounded-xl w-48 py-5 h-12 text-base my-5 mx-auto flex justify-center items-center font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[linear-gradient(to_right_bottom,rgb(255,173,118),rgb(250,132,13))] hover:scale-[1.01] active:scale-[0.98] max-[1100px]:self-center">
                    Saiba Mais
                </button>
            </div>

            <img src={Membros} alt="Membros Serra Jr." className="rounded-xl w-[90%] h-full object-cover max-[1100px]:hidden" />
        </div>
    )
}

export default SobreNos