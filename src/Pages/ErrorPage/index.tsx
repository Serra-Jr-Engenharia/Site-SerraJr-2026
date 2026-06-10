import erro from "../../Assets/erro.png";

export default function ErroPage() {
    return (
        <div>
            <div className="flex flex-col justify-center items-center m-[60px]">
                <div className="flex flex-col justify-center items-center m-[50px]">
                    <img src={erro} className="w-48 h-48" />
                    <div className="text-5xl text-serra-dark font-semibold">ERROR 404</div>
                    <p className="m-0 text-serra-dark text-lg">Página não encontrada!</p>
                </div>
            </div>
        </div>
    );
}