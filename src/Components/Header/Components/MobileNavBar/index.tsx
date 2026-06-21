import { Link } from "react-router-dom";

interface MobileNavBar{
    status: boolean
    toogle: (value: boolean) => void
}

const MobileNavBar: React.FC<MobileNavBar> = ({status, toogle}) =>{

    return(
        <div className={`absolute top-[90px] left-0 w-full bg-white border-b-[6px] border-black shadow-brutalist-2 min-[1101px]:hidden ${status ? 'opacity-100 visible pointer-events-auto transition-opacity duration-200' : 'opacity-0 invisible pointer-events-none transition-opacity duration-200'}`}>
            <Link className="flex items-center px-margin-mobile py-4 border-b-[2px] border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/'>HOME</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-[2px] border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/SobreNos'>SOBRE NÓS</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-[2px] border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/computacao'>COMPUTAÇÃO</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-[2px] border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/mecanica'>MECÂNICA</Link>
            <Link className="flex items-center px-margin-mobile py-4 border-b-[2px] border-black/10 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/serraLab'>SERRA LAB</Link>
            <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-tertiary-fixed hover:px-[28px] transition-all no-underline" onClick={() => toogle(!status)} to='/contatos'>CONTATO</Link>
        </div>
    )
}

export default MobileNavBar
