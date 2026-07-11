import { Link } from "react-router-dom";

interface MobileNavBar{
    status: boolean
    toogle: (value: boolean) => void
}

const MobileNavBar: React.FC<MobileNavBar> = ({status, toogle}) =>{

    return(
        <nav
            id="mobile-nav"
            aria-label="Menu mobile"
            className={`absolute top-[90px] left-0 w-full bg-white border-b-[6px] border-black shadow-brutalist-2 min-[1101px]:hidden ${status ? 'opacity-100 visible pointer-events-auto transition-opacity duration-200' : 'opacity-0 invisible pointer-events-none transition-opacity duration-200'}`}
        >
            <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/'>HOME</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/SobreNos'>SOBRE NÓS</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-6 border-black text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/servicos'>ÁREAS</Link>

            <div className="bg-white">
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/computacao'>COMPUTAÇÃO</Link>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/mecanica'>MECÂNICA</Link>
                <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/serraLab'>SERRA LAB</Link>
            </div>

            <div className="bg-primary-fixed border-t-6 border-black">
                <div className="px-margin-mobile pt-3 pb-1">
                    <span className="font-black text-xs text-black/50 uppercase tracking-widest">COMPUTAÇÃO</span>
                </div>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/websites'>WEBSITES</Link>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/sistemas-web'>SISTEMAS WEB</Link>
                <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/app-mobile'>APP MOBILE</Link>
            </div>

            <div className="bg-secondary-fixed-dim border-t-6 border-black">
                <div className="px-margin-mobile pt-3 pb-1">
                    <span className="font-black text-xs text-black/50 uppercase tracking-widest">MECÂNICA</span>
                </div>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/manutencao-equipamentos'>MANUT. EQUIPAMENTOS</Link>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/desenho-tecnico'>DESENHO TÉCNICO</Link>
                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/prototipagem'>PROTOTIPAGEM</Link>
                <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/automacao'>AUTOMAÇÃO</Link>
            </div>

            <Link className="flex items-center px-margin-mobile py-4 border-t-6 border-black text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/contatos'>CONTATO</Link>
        </nav>
    )
}

export default MobileNavBar
