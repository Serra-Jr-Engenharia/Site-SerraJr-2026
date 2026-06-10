import { Link } from "react-router-dom";

interface MobileNavBar{
    status: boolean
    toogle: Function
}

const MobileNavBar: React.FC<MobileNavBar> = ({status, toogle}) =>{

    return(
        <div className={`flex items-center justify-center flex-col bg-[rgb(4,2,28)] rounded-b-[20px] absolute top-[17vh] right-0 w-[40vw] mr-2.5 text-white min-[1024px]:invisible ${status ? 'opacity-90 visible transition-opacity duration-500' : 'opacity-0 invisible transition-opacity duration-500'}`}>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/'>Home</Link>
            </div>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/SobreNos'>Sobre Nós</Link>
            </div>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/computacao'>Computação</Link>
            </div>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/mecanica'>Mecânica</Link>
            </div>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/serralab'>Serra Lab</Link>
            </div>
            <div className="flex justify-center items-center text-[1.4rem] list-none py-2.5 w-full hover:opacity-70 min-[3840px]:w-full min-[3840px]:h-full min-[3840px]:text-[2.5rem]">
                <Link className="no-underline text-white list-none opacity-100" onClick={() => toogle(!status)} to='/contatos'>Contatos</Link>
            </div>
        </div>
    )
}
 
export default MobileNavBar
