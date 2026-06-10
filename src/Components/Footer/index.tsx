import { Link } from "react-router-dom";
import LogoSerra from "../../Assets/Global/LogoSerra.svg";
import Instagram from "../../Assets/Global/instagram.svg";
import Facebook from "../../Assets/Global/facebook.svg";
import Linkedin from '../../Assets/Global/linkedin.svg'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col bg-serra-dark px-14 py-4 text-white max-[1100px]:p-4 max-[768px]:p-3">
      <div className="min-h-[17vh] flex justify-between items-center max-[1100px]:min-h-auto max-[1100px]:flex-col max-[1100px]:gap-5">
        <div className="flex items-center justify-center gap-1 flex-shrink-0">
          <img
            src={LogoSerra}
            alt="Logo da serra junior"
            width={60}
            height={"auto"}
            style={{ marginRight: "20px" }}
          />
          <Link
            to={"https://www.instagram.com/serrajreng/?hl=pt"}
            target="blank"
          >
            <img
              src={Instagram}
              alt="Logo do instagram"
              width={25}
              height={"auto"}
            />
          </Link>

          <Link
            to={"https://www.facebook.com/serrajreng/?locale=pt_BR"}
            target="blank"
          >
            <img
              src={Facebook}
              alt="Logo do Facebook"
              width={25}
              height={"auto"}
            />
          </Link>
          <Link
            to={
              "https://www.linkedin.com/company/serra-jr--engenharia/?originalSubdomain=br"
            }
            target="blank"
          >
            <img
              src={Linkedin}
              alt="Logo do linkedin"
              width={25}
              height={"auto"}
            />
          </Link>
        </div>

        <div className="flex items-center justify-center gap-5 flex-wrap max-[1100px]:flex-col max-[1100px]:gap-4 max-[1100px]:w-full max-[768px]:gap-2.5">
          <div className="flex justify-center text-center items-center flex-col w-fit min-w-[150px] max-[1100px]:w-full max-[1100px]:min-w-0">
            <h4 style={{ margin: "5px 0", fontSize: "clamp(0.875rem,2.5vw,1rem)" }}>CONTATO</h4>
            <Link to={"SERRAJR@IPRJ.UERJ.BR"} style={{ color: "white " }}>
              <p className="break-words">SERRAJR@IPRJ.UERJ.BR</p>
            </Link>
          </div>
          <div className="flex justify-center text-center items-center flex-col w-fit min-w-[150px] max-[1100px]:w-full max-[1100px]:min-w-0">
            <h4 style={{ margin: "5px 0", fontSize: "clamp(0.875rem,2.5vw,1rem)" }}>ATENDIMENTO</h4>
            <p className="my-1 whitespace-nowrap max-[768px]:whitespace-normal" style={{ fontSize: "clamp(0.75rem,2vw,1rem)" }}>SEGUNDA À SEXTA</p>
            <p className="my-1 whitespace-nowrap max-[768px]:whitespace-normal" style={{ fontSize: "clamp(0.75rem,2vw,1rem)" }}>9H - 19H</p>
          </div>
          <div className="flex justify-center text-center items-center flex-col w-fit min-w-[150px] max-[1100px]:w-full max-[1100px]:min-w-0">
            <h4 style={{ margin: "5px 0", fontSize: "clamp(0.875rem,2.5vw,1rem)" }}>INSTITUCIONAL</h4>
            <p className="my-1 whitespace-nowrap max-[768px]:whitespace-normal" style={{ fontSize: "clamp(0.75rem,2vw,1rem)" }}>SERRA JR ENGENHARIA</p>
          </div>
        </div>
      </div>

      <hr className="w-full h-px my-5 border-none bg-white/20 max-[768px]:my-4" />

      <div className="flex w-full justify-between gap-5 max-[1100px]:justify-center max-[1100px]:items-center max-[1100px]:flex-col max-[1100px]:gap-2.5 max-[1100px]:text-center">
        <div>
          <p className="font-bold" style={{ margin: 0, fontSize: "clamp(0.75rem,2vw,1rem)" }}>{currentYear} © SERRA JR. ENGENHARIA </p>
        </div>
        <div>
          <p className="font-bold" style={{ margin: 0, fontSize: "clamp(0.75rem,2vw,1rem)" }}>TODOS OS DIREITOS RESERVADOS</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
