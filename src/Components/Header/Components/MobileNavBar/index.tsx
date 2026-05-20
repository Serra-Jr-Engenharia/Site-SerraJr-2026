import { Link } from "react-router-dom";

import { 
    LinkContainer,
    MobileMenu
} from './style';

interface MobileNavBar{
    status: boolean
    toogle: Function
}

const MobileNavBar: React.FC<MobileNavBar> = ({status, toogle}) =>{

    return(
        <MobileMenu activeStyle={status}>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/'>Home</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/SobreNos'>Sobre Nós</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/desenvolvimento-de-software'>Desenvolvimento de Software</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/engenharia-e-desenvolvimento-de-produtos'>Engenharia e Des. de Produtos</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/automacao-industrial'>Automação Industrial</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/manufatura-mecanica'>Manufatura Mecânica</Link>
            </LinkContainer>
            <LinkContainer>
                <Link onClick={() => toogle(!status)} to='/contatos'>Contatos</Link>
            </LinkContainer>
        </MobileMenu>
    )
}
 
export default MobileNavBar