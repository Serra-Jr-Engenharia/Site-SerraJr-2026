import { Link } from "react-router-dom";
import Instagram from "../../Assets/Global/instagram.svg";
import Facebook from "../../Assets/Global/facebook.svg";
import Linkedin from '../../Assets/Global/linkedin.svg'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white w-full py-12 px-margin-mobile desktop:py-20 desktop:px-margin-desktop border-t-[8px] border-secondary-container">
      <div className="flex flex-col desktop:flex-row justify-between gap-10 desktop:gap-16 w-full">
        {/* Coluna esquerda */}
        <div className="flex flex-col gap-6 desktop:gap-8">
          <div className="text-3xl desktop:text-6xl font-black uppercase tracking-tighter inline-block transform -rotate-2">
            <span className="text-white">SERRA</span>{" "}
            <span className="text-secondary-container">JR.</span>
          </div>
          <p className="text-base desktop:text-2xl font-bold text-white/80 border-l-[6px] border-secondary-container pl-4 desktop:pl-6 py-2">
            Construindo o futuro através da engenharia bruta.
          </p>
          <div className="flex gap-3">
            <Link
              to={"https://www.instagram.com/serrajr.eng/"}
              target="blank"
              aria-label="Instagram da Serra Jr. Engenharia"
              className="bg-secondary-container border-4 border-black p-2 shadow-brutalist-1 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all"
            >
              <img src={Instagram} alt="" aria-hidden="true" width={24} height={24} className="block invert" />
            </Link>
            <Link
              to={"https://www.facebook.com/serrajreng/?locale=pt_BR"}
              target="blank"
              aria-label="Facebook da Serra Jr. Engenharia"
              className="bg-secondary-container border-4 border-black p-2 shadow-brutalist-1 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all"
            >
              <img src={Facebook} alt="" aria-hidden="true" width={24} height={24} className="block invert" />
            </Link>
            <Link
              to={"https://www.linkedin.com/company/serra-jr--engenharia/?originalSubdomain=br"}
              target="blank"
              aria-label="LinkedIn da Serra Jr. Engenharia"
              className="bg-secondary-container border-4 border-black p-2 shadow-brutalist-1 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutalist-2 transition-all"
            >
              <img src={Linkedin} alt="" aria-hidden="true" width={24} height={24} className="block invert" />
            </Link>
          </div>
        </div>

        {/* Coluna direita */}
        <div className="grid grid-cols-2 gap-8 desktop:flex desktop:flex-row desktop:gap-16">
          <nav aria-label="Navegação do rodapé" className="flex flex-col gap-3 desktop:gap-4">
            <h4 className="text-secondary-container font-black text-base desktop:text-lg uppercase tracking-tight">Navegação</h4>
            <Link to="/" className="text-base desktop:text-xl font-black text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] uppercase w-fit no-underline">Home</Link>
            <Link to="/SobreNos" className="text-base desktop:text-xl font-black text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] uppercase w-fit no-underline">Sobre Nós</Link>
          </nav>

          <nav aria-label="Áreas de atuação do rodapé" className="flex flex-col gap-3 desktop:gap-4">
            <h4 className="text-secondary-container font-black text-base desktop:text-lg uppercase tracking-tight">Áreas</h4>
            <Link to="/computacao" className="text-base desktop:text-xl font-black text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] uppercase w-fit no-underline">Computação</Link>
            <Link to="/mecanica" className="text-base desktop:text-xl font-black text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] uppercase w-fit no-underline">Mecânica</Link>
            <Link to="/serraLab" className="text-base desktop:text-xl font-black text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] uppercase w-fit no-underline">Serra Lab</Link>
          </nav>

          <div className="flex flex-col gap-3 desktop:gap-4">
            <h4 className="text-secondary-container font-black text-base desktop:text-lg uppercase tracking-tight">Contato</h4>
            <a href="mailto:SERRAJR@IPRJ.UERJ.BR" aria-label="E-mail de contato: serrajr@iprj.uerj.br" className="text-sm desktop:text-lg font-bold text-white/85 hover:text-primary hover:bg-secondary-container px-2 py-0.5 transition-[background-color,color,box-shadow,transform] w-fit no-underline wrap-break-word">SERRAJR@IPRJ.UERJ.BR</a>
            <div className="flex flex-col gap-1 mt-1 desktop:mt-2">
              <h5 className="text-serra-orange-light font-black text-sm desktop:text-base uppercase tracking-tight">Atendimento</h5>
              <p className="text-sm desktop:text-base font-bold text-white/85">Segunda à Sexta</p>
              <p className="text-sm desktop:text-base font-bold text-white/85">9h - 19h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div aria-label="Copyright" className="text-xs desktop:text-lg font-bold text-white/60 mt-10 desktop:mt-12 pt-6 desktop:pt-8 border-t border-white/15">
        © {currentYear} Serra Jr. Engenharia. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
