import React from "react";
import {
  BrasilJuniorContainer,
  SealWrapper,
  SealImage,
  TextContent,
  Title,
  Description,
} from "./style";
import seloEj from "../../../../Assets/SobreNos/selo-ej.png";

const BrasilJuniorSection: React.FC = () => {
  return (
    <BrasilJuniorContainer>
      <SealWrapper>
        <SealImage src={seloEj} alt="Selo Brasil Júnior" />
      </SealWrapper>
      <TextContent>
        <Title>Brasil Júnior</Title>
        <Description>
          A Serra Jr é federada à Brasil Júnior, uma confederação de empresas juniores comprometida com a excelência, inovação e responsabilidade social. Esse selo representa nosso compromisso com os melhores padrões de qualidade e ética empresarial.
        </Description>
      </TextContent>
    </BrasilJuniorContainer>
  );
};

export default BrasilJuniorSection;
