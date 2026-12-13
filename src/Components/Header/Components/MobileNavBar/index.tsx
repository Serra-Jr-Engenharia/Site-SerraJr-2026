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
            className={`absolute top-[90px] left-0 w-full bg-white border-b-[6px] border-black shadow-brutalist-2 desktop:hidden transition-all duration-300 ease-out ${status ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 -translate-y-4 invisible pointer-events-none duration-200'}`}
        >
            <ul role="list" className="m-0 p-0 list-none">
                <li>
                    <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/'>HOME</Link>
                </li>
                <li>
                    <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/SobreNos'>SOBRE NÓS</Link>
                </li>
                <li>
                    <div className="bg-white border-b-6 border-black">
                        <div className="px-margin-mobile pt-3 pb-1">
                            <span className="font-black text-xs text-black/50 uppercase tracking-widest">ÁREAS</span>
                        </div>
                        <ul role="list" className="m-0 p-0 list-none">
                            <li>
                                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/computacao'>COMPUTAÇÃO</Link>
                            </li>
                            <li>
                                <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/mecanica'>MECÂNICA</Link>
                            </li>
                            <li>
                                <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/serraLab'>SERRA LAB</Link>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>

            <div className="bg-surface-variant border-t-6 border-black">
                <div className="px-margin-mobile pt-3 pb-1">
                    <span className="font-black text-xs text-black/50 uppercase tracking-widest">COMPUTAÇÃO</span>
                </div>
                <ul role="list" className="m-0 p-0 list-none">
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/websites'>WEBSITES</Link>
                    </li>
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/sistemas-web'>SISTEMAS WEB</Link>
                    </li>
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/app-mobile'>APP MOBILE</Link>
                    </li>
                </ul>
            </div>

            <div className="bg-white border-t-6 border-black">
                <div className="px-margin-mobile pt-3 pb-1">
                    <span className="font-black text-xs text-black/50 uppercase tracking-widest">MECÂNICA</span>
                </div>
                <ul role="list" className="m-0 p-0 list-none">
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/manutencao-equipamentos'>MANUT. EQUIPAMENTOS</Link>
                    </li>
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/desenho-tecnico'>DESENHO TÉCNICO</Link>
                    </li>
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 border-b-2 border-black/10 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/prototipagem'>PROTOTIPAGEM</Link>
                    </li>
                    <li>
                        <Link className="flex items-center px-margin-mobile py-4 text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/automacao'>AUTOMAÇÃO</Link>
                    </li>
                </ul>
            </div>

            <ul role="list" className="m-0 p-0 list-none">
                <li>
                    <Link className="flex items-center px-margin-mobile py-4 border-t-6 border-black text-black font-black text-xl uppercase hover:bg-secondary-container hover:text-primary hover:px-7 transition-all no-underline" onClick={() => toogle(!status)} to='/contatos'>CONTATO</Link>
                </li>
            </ul>
        </nav>
    )
}

export default MobileNavBar
