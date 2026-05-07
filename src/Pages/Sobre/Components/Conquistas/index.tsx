import React from "react";
import {
  Section,
  SectionHeader,
  SectionTitle,
  TitleBar,
  Grid,
  AwardCard,
  AwardPhoto,
  Overlay,
  Caption,
} from "./style";

// ─────────────────────────────────────────────
// Para adicionar novas conquistas/premiações, basta
// inserir um novo objeto nesta lista:
// { src: MinhaFoto, caption: "Nome do prêmio" }
//
// Você pode importar a imagem no topo do arquivo:
// import MinhaPremio from "../../../../Assets/SobreNos/minha-premiacao.jpg";
// ─────────────────────────────────────────────
const AWARDS: { src: string; caption: string }[] = [
  // Adicione suas conquistas aqui!
  // Exemplo:
  // { src: Premiacao1, caption: "Melhor EJ - Brasil Júnior 2024" },
  // { src: Premiacao2, caption: "Prêmio de Inovação 2023" },
];

const Conquistas: React.FC = () => {
  if (AWARDS.length === 0) return null;

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Conquistas & Premiações</SectionTitle>
        <TitleBar />
      </SectionHeader>

      <Grid>
        {AWARDS.map((award, index) => (
          <AwardCard key={index}>
            <AwardPhoto src={award.src} alt={award.caption} />
            <Overlay>
              <Caption>{award.caption}</Caption>
            </Overlay>
          </AwardCard>
        ))}
      </Grid>
    </Section>
  );
};

export default Conquistas;
