import { getMembers, Member } from "./members";

// ---------------------------------------------------------------------------
// Imagens de preview
// ---------------------------------------------------------------------------
import previewEtarserra from "../Assets/Projects/etarserra.png";
import previewOds from "../Assets/Projects/odz.png";
import previewPpgctm from "../Assets/Projects/ppgctm.png";

// ---------------------------------------------------------------------------
// Imagens (Logo) de Computação
// ---------------------------------------------------------------------------
import cervejelas from "../Assets/Computacao/Cervejelas.png";
import tmfComp from "../Assets/Computacao/TMF.png";
import ods from "../Assets/Computacao/odsquiz 1.png";
import prownovar from "../Assets/Computacao/prownovar.png";
import etar from "../Assets/Computacao/etarserra 2023.png";
import friburguense from "../Assets/Computacao/Friburguense.svg";
import ppgctm from "../Assets/Computacao/Logo-PPG-CTM.png";
import serra from "../Assets/Projects/serra.png";
import pagil from "../Assets/CompPage/pagil.svg";

// ---------------------------------------------------------------------------
// Imagens (Logo) de Mecânica
// ---------------------------------------------------------------------------
import baleLiteral from "../Assets/MechanicPage/baleLiteral.svg";
import marmitex from "../Assets/MechanicPage/marmitex.svg";
import vicentePaula from "../Assets/MechanicPage/vicente.svg";
import tmfMec from "../Assets/MechanicPage/tmf.svg";
import soledade from "../Assets/MechanicPage/soledade.svg";
import chassi from "../Assets/MechanicPage/chassi-2.svg";
import laje from "../Assets/MechanicPage/LAJE.jpeg";

export type ServiceCategory =
  | "computacao"
  | "websites"
  | "sistemas-web"
  | "app-mobile"
  | "mecanica"
  | "automacao"
  | "prototipagem"
  | "desenho-tecnico"
  | "manutencao-equipamentos";

export interface Project {
  id?: string;
  title: string;
  description?: string;
  img: string;
  info: string;
  link: string;
  members: Member[];
  siteImage?: string;
  services: ServiceCategory[];
}

interface ProjectInput {
  id?: string;
  title: string;
  description?: string;
  img: string;
  /** Descrição completa exibida no popup */
  info: string;
  /** URL do projeto (deixe "" se não houver) */
  link?: string;
  /** Nomes exatos conforme cadastrado em members.ts */
  members?: string[];
  /** Imagem de preview do projeto (Assets/Projects/) */
  siteImage?: string;
  /** Páginas de serviço onde o projeto aparece */
  services: ServiceCategory[];
}

function make(input: ProjectInput): Project {
  return {
    id: input.id,
    title: input.title,
    description: input.description,
    img: input.img,
    info: input.info,
    link: input.link ?? "",
    members: getMembers(input.members ?? []),
    siteImage: input.siteImage,
    services: input.services,
  };
}

// ---------------------------------------------------------------------------
// Projetos de Computação
// ---------------------------------------------------------------------------
export const computacaoProjects: Project[] = [
  make({
    id: "static-comp-cervejelas",
    title: "Cervejelas",
    img: cervejelas,
    info: "Site desenvolvido para o evento CervejElas 2023, que foi um encontro de mulheres produtoras de cerveja e ocorreu entre 21 e 22 de janeiro em Teresópolis. O site foi pensado prezando pela simplicidade e clareza ao mostrar as informações, por meio de uma landing page com design moderno e limpo. Contou com um cronômetro em contagem regressiva até o dia do evento, mapas indicando o local de realização, informações sobre atrações, ferramentas de acessibilidade (VLibras), entre outras coisas.",
    link: "https://cervejelas.com.br/",
    members: ["André Barros", "Caio Bindella", "Victor Luis", "Kauan Peçanha", "Carolina Dornelas", "Davidson", "Gustavo Curty", "Vinicius Monnerat"],
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-ppgctm",
    title: "PPG-CTM",
    img: ppgctm,
    info: "Projeto para desenvolvimento de um website com intuito de apresentar o programa de pós-graduação em Ciência e Tecnologia dos Materiais. O objetivo principal do projeto é desenvolver uma interface que exiba os conteúdos presentes no programa de Pós-Graduação em Ciência e Tecnologia dos Materiais, tal como notícias, objetivos, apresentação dos laboratórios com fotos e uma breve descrição, linhas de pesquisa, os docentes responsáveis e um meio de contato. Além disso, foi aplicada a tradução da página para Inglês e Espanhol.",
    link: "https://www.ppgctm.iprj.uerj.br/",
    members: ["Carolina Dornelas", "Felipe Carrancho", "Gabrielle Ferreira", "Guilherme Alves", "Gustavo Curty", "Gustavo Dias", "Luís Felipe Braido"],
    siteImage: previewPpgctm,
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-serra-2022",
    title: "Site Serra Jr 2022",
    img: serra,
    info: "O objetivo do projeto era reestruturar o site da Serra Jr. Engenharia, visto que o site antigo estava bem lento e com um design ultrapassado.",
    link: "https://www.serrajr.eng.br/",
    members: ["Caio Bindella", "Carolina Dornelas", "Felipe Anderson", "João Matheus", "Manoel Rodrigues", "Thiago Paixão", "Victor Luis"],
    services: ["computacao"],
  }),
  make({
    id: "static-comp-ods-quiz",
    title: "ODS Quiz",
    img: ods,
    info: "Site desenvolvido pela equipe Serra HackClub durante o Hackaton Hack2030, ocorrido em novembro de 2022 no Rio de Janeiro e organizado pela UERJ. O objetivo do hackaton foi gerar soluções que facilitassem a gestão e acompanhamento dos Objetivos de Desenvolvimento Sustentável da ONU no Rio de Janeiro. O site apresenta todo um sistema de cadastro de usuários, iniciativas e um quiz onde qualquer pessoa pode responder e ter um feedback do quanto o seu entorno está alinhado com os ODS.",
    link: "https://odsquiz.netlify.app/",
    members: ["Victor Luis", "Caio Bindella", "Kauan Peçanha", "Manoel Rodrigues"],
    siteImage: previewOds,
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-friburguense",
    title: "Projeto Friburguense",
    img: friburguense,
    info: "O projeto consistiu no desenvolvimento de um Website voltado à aquisição de planos de sócio torcedor do Friburguense Atlético Clube. O site contém as funcionalidades de cadastro e login, com um sistema de pagamentos integrado. Além disso, possui uma aba dedicada aos patrocinadores do clube, com um slider para exibição de seus logotipos.",
    link: "",
    members: ["João Vitor Muniz", "Leticia Bussinger", "Ramon Ribeiro"],
    services: ["computacao", "sistemas-web"],
  }),
  make({
    id: "static-comp-tmf",
    title: "Projeto TMF",
    img: tmfComp,
    info: "O projeto consistiu no desenvolvimento de um website para a TMF Usinagem, para exibição de produtos e serviços oferecidos pela empresa. O site conta com o catálogo de produtos, além da possibilidade de agendamento de orçamento dos serviços oferecidos pela funcionalidade de envio de e-mails. Também há páginas de informações sobre a empresa e um mapa integrado exibindo a localização da mesma.",
    link: "https://usinagemtmf.com.br/",
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-etarserra",
    title: "ETArserra 2022",
    img: etar,
    info: "Site em WordPress feito para o evento acadêmico Etarserra 2022, que ocorreu de 18 a 21 de outubro em Nova Friburgo. Conta com informações sobre como se inscrever, horários de apresentação, história do evento, entre outras coisas. Foi dado um enfoque bem grande em acessibilidade neste projeto, que conta com várias ferramentas para pessoas com baixa visão, além da tradução em libras de todo o site usando a tecnologia VLibras.",
    link: "https://etarserra.com/",
    members: ["Kauan Peçanha", "Moisés Alves", "Victor Luis"],
    siteImage: previewEtarserra,
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-prownovar",
    title: "Prownovar",
    img: prownovar,
    info: "Site informativo desenvolvido para a empresa de engenharia naval, offshore e industrial Prownovar. O site detalha a história da empresa, como atuam, seus principais cases de sucesso e as linhas de atuação da companhia. Além disso, conta com um formulário de contato onde é possível enviar um email direto para a empresa.",
    link: "https://serrajrengenharia.github.io/prownovar-project/",
    members: ["Guilherme Fialho", "João Matheus", "Maike William", "Thiago Paixão"],
    services: ["computacao", "websites"],
  }),
  make({
    id: "static-comp-pagil",
    title: "Pagil Serrana",
    img: pagil,
    info: "Projeto de site informativo em WordPress para divulgar os serviços da empresa de aluguel e venda de peças para equipamentos pesados Pagil Serrana. Conta com informações sobre a história da empresa e detalha os equipamentos e peças que a empresa tem a disposição para venda ou aluguel.",
    link: "https://pagilserrana.com.br/",
    members: ["Diogo Cardinot", "Julya Matias", "Maike William", "Moisés Alves", "Pedro Longue", "Thiago Paixão"],
    services: ["computacao", "websites"],
  }),
];

// ---------------------------------------------------------------------------
// Projetos de Mecânica
// ---------------------------------------------------------------------------
export const mecanicaProjects: Project[] = [
  make({
    id: "static-mec-bale-literal",
    title: "Projeto Balé Literal",
    img: baleLiteral,
    info: "Projeto desenvolvido para a exposição Balé Literal da artista Laura Lima, que entrou em exposição em maio de 2023 no Museu de Arte Contemporânea de Barcelona (MACBA). A Serra prestou consultoria e atuou na programação dos movimentos de algumas das peças expostas usando componentes eletrônicos como Arduino, servomotores e motor de passo. Além disso, algumas peças e caixas de redução foram impressas pela própria Serra Jr. usando suas impressoras 3D.",
    members: ["Vinicius Monnerat", "Fellipe Moraes", "Kauan Peçanha"],
    services: ["mecanica", "automacao", "prototipagem"],
  }),
  make({
    id: "static-mec-marmitex",
    title: "Projeto Marmitex",
    img: marmitex,
    info: "O problema apresentado foi a necessidade do aumento do rendimento da máquina e, consequentemente aumento da sua produtividade. Executou-se o desenvolvimento de desenho mecânico 3D e 2D de um maquinário de fabricação de quentinhas já existente (Marmitex ANEC). A entrega do projeto conteve o modelo em 3D da máquina montada e uma ficha técnica com o desenho mecânico.",
    services: ["mecanica", "desenho-tecnico"],
  }),
  make({
    id: "static-mec-sao-vicente",
    title: "Projeto São Vicente de Paula",
    img: vicentePaula,
    info: "A instituição possuía um problema recorrente no cuidado dos idosos que era a dificuldade na hora do banho. Os equipamentos utilizados não eram adequados à instalação dos banheiros, o que dificultava o manejo dos idosos e havia um problema com acúmulo de água nas macas. A Serra Jr. Engenharia foi ao local, estudou as instalações onde eram realizados os banhos, com a medição em mãos foi desenvolvida uma maca que atendia perfeitamente à necessidade, ela possui apoios que são encaixadas na parede e que auxiliam a levantar e descer os idosos, diminuindo o esforço físico dos enfermeiros, além de possuir um sistema de drenagem de água evitando o acúmulo de água. Além do desenvolvimento da mecânica da maca, também foi feito um estudo de materiais para selecionar o mais adequado para evitar corrosão, baixa resistência e durabilidade, alta oxidação e, assim, garantindo uma vida útil bem longa ao equipamento.",
    services: ["mecanica", "prototipagem"],
  }),
  make({
    id: "static-mec-tmf",
    title: "Projeto TMF",
    img: tmfMec,
    info: "O projeto para a empresa de usinagem e tornearia, TMF, consistiu no desenvolvimento de um desenho técnico e modelagem 3D de uma máquina para produção de sacolas e bolsas de papel. A empresa possuía a máquina, porém, tinha a necessidade de obter o desenho 2D e 3D para poder comercializar o equipamento. A Serra Jr. Engenharia foi à fábrica, mediu até o menor dos parafusos do maquinário, fez a modelagem no software SolidWorks e entregou todos os desenhos do maquinário, possibilitando a comercialização do mesmo.",
    link: "https://usinagemtmf.com.br/",
    services: ["mecanica", "desenho-tecnico"],
  }),
  make({
    id: "static-mec-soledade",
    title: "Projeto Fazenda Soledade",
    img: soledade,
    info: "O projeto de automação industrial consistiu na implementação de uma válvula solenóide acionada automaticamente com a finalidade de obter um melhor controle de temperatura do refluxo, um processo fundamental na destilação da cachaça. A implementação foi realizada em todos os alambiques. Acompanhando o sistema automatizado também foi desenvolvido um software com uma IHM (Interface Homem-Máquina) que permite ao operador ter acesso à todas as informações do sistema como temperatura, nível de tanque e com uma função de gerar um relatório no formato estipulado pela cachaçaria com todas as informações de produção de determinado intervalo de tempo.",
    services: ["mecanica", "automacao"],
  }),
  make({
    id: "static-mec-chassi",
    title: "Projeto Chassi de Moto",
    img: chassi,
    info: "O projeto realizado consistiu na execução de um desenho técnico e da modelagem CAD de um chassi de motocicleta seguindo todas as normas da ABNT e DETRAN para que o projeto pudesse passar por um processo de registro de patente e comercialização com finalidade de aplicação real na construção de motocicletas.",
    services: ["mecanica", "desenho-tecnico"],
  }),
  make({
    id: "static-mec-laje",
    title: "Projeto Lar Abrigo Amor a Jesus",
    img: laje,
    info: "O problema enfrentado foi em relação a utilização das cadeiras de rodas presente no abrigo, o qual foi constatado alto índice de oxidação e/ou rompimentos de suas peças. Após a realização de testes em laboratório, quanto a oxidação e análise estrutral e testes no próprio equipamento foi desenvolvido um manual de uso com a especificação de cada cadeira com o objetivo de aumento da durabilidade.",
    services: ["mecanica", "manutencao-equipamentos"],
  }),
];

export const allStaticProjects: Project[] = [
  ...computacaoProjects,
  ...mecanicaProjects,
];

export function getStaticProjectsByService(service: ServiceCategory): Project[] {
  return allStaticProjects.filter((project) =>
    project.services.includes(service),
  );
}

// ---------------------------------------------------------------------------
// Exports por Área de Serviço (compatibilidade retroativa)
// ---------------------------------------------------------------------------
export const websitesProjects: Project[] = getStaticProjectsByService("websites");
export const sistemasWebProjects: Project[] = getStaticProjectsByService("sistemas-web");
export const appMobileProjects: Project[] = getStaticProjectsByService("app-mobile");
export const automacaoProjects: Project[] = getStaticProjectsByService("automacao");
export const prototipagemProjects: Project[] = getStaticProjectsByService("prototipagem");
export const desenhoTecnicoProjects: Project[] = getStaticProjectsByService("desenho-tecnico");
export const manutencaoEquipamentosProjects: Project[] =
  getStaticProjectsByService("manutencao-equipamentos");
