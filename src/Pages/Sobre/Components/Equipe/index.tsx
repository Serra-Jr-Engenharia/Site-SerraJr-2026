import React from "react";
import {
  Section,
  SectionHeader,
  SectionTitle,
  TitleBar,
  Grid,
  PhotoCard,
  Photo,
  Overlay,
  Caption,
} from "./style";

import CentralRio25 from "../../../../Assets/SobreNos/centralrio.jpeg";
import RJ7426 from "../../../../Assets/SobreNos/rj76.jpg";
import ONDE26 from "../../../../Assets/SobreNos/onde26.jpg"

// ─────────────────────────────────────────────
// Para adicionar novos membros/fotos, basta inserir
// um novo objeto nesta lista:
// { src: MinhaFoto, caption: "Legenda aqui" }
// ─────────────────────────────────────────────
const TEAM_PHOTOS = [
  { src: CentralRio25, caption: "Equipe presente no CentralRio 2025" },
  { src: RJ7426, caption: "Equipe presente no RJ74º 2026" },
  { src: ONDE26, caption: "Equipe presente no ONDE 2026" },
];

const Equipe: React.FC = () => {
  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Eventos</SectionTitle>
        <TitleBar />
      </SectionHeader>

      <Grid>
        {TEAM_PHOTOS.map((item, index) => (
          <PhotoCard key={index}>
            <Photo src={item.src} alt={item.caption} />
            <Overlay>
              <Caption>{item.caption}</Caption>
            </Overlay>
          </PhotoCard>
        ))}
      </Grid>
    </Section>
  );
};

export default Equipe;
