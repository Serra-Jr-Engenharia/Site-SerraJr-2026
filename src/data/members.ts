export interface Member {
  name: string;
  link: string;
}

/**
 * Diretório central de membros.
 * Adicione ou atualize o LinkedIn de cada membro aqui.
 * Deixe a string vazia ("") quando o link não estiver disponível.
 */
export const membersDirectory: Record<string, string> = {
  "André Barros": "https://www.linkedin.com/in/andrefcbarros/",
  "Caio Bindella": "https://www.linkedin.com/in/caio-bindella/",
  "Carolina Dornelas": "https://www.linkedin.com/in/carolina-dornelas-35845b237/",
  "Davidson": "https://www.linkedin.com/in/davidson-oliveira-2bb42a163/",
  "Diogo Cardinot": "https://www.linkedin.com/in/diogo-cardinot-441675194/",
  "Felipe Anderson": "https://www.linkedin.com/in/felipe-anderson-arcanjo-rodrigues-396414245/",
  "Felipe Carrancho": "https://www.linkedin.com/in/felipecarrancho/",
  "Fellipe Moraes": "https://www.linkedin.com/in/fellipe-de-s%C3%A1-moraes/",
  "Gabrielle Ferreira": "https://www.linkedin.com/in/gabriellefoliv/",
  "Guilherme Alves": "",
  "Guilherme Fialho": "https://www.linkedin.com/in/guilherme-cagide-fialho/",
  "Gustavo Curty": "https://www.linkedin.com/in/gustavocurty/",
  "Gustavo Dias": "https://www.linkedin.com/in/gusdiaso/",
  "João Matheus": "",
  "João Vitor Muniz": "",
  "Julya Matias": "https://www.linkedin.com/in/j%C3%BAlya-matias/",
  "Kauan Peçanha": "https://www.linkedin.com/in/kauan-pe%C3%A7anha-171539241",
  "Leticia Bussinger": "https://www.linkedin.com/in/leticia-bussinger/",
  "Luís Felipe Braido": "https://www.linkedin.com/in/lu%C3%ADs-felipe-braido-857a28352/",
  "Maike William": "https://www.linkedin.com/in/maike-william/",
  "Manoel Rodrigues": "https://www.linkedin.com/in/manoelrodrigues7/",
  "Moisés Alves": "https://www.linkedin.com/in/moisesravels/",
  "Pedro Longue": "https://www.linkedin.com/in/pedro-longue-3b3b22203/",
  "Ramon Ribeiro": "",
  "Thiago Paixão": "https://www.linkedin.com/in/thiago-paix%C3%A3o-ab038621a/",
  "Victor Luis": "https://www.linkedin.com/in/victor-luis-teixeira-reis/",
  "Vinicius Monnerat": "https://www.linkedin.com/in/vinicius-c-monnerat/",
};

/**
 * Retorna a lista de membros no formato { name, link } a partir de uma lista de nomes.
 * Os links são buscados automaticamente do diretório acima.
 */
export function getMembers(names: string[]): Member[] {
  return names.map((name) => ({
    name,
    link: membersDirectory[name] ?? "",
  }));
}
