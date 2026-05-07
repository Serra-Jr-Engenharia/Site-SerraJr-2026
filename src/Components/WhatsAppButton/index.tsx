import React from "react";
import { WhatsAppButtonContainer } from "./style";
import WhatsAppIcon from "../../Assets/Global/whatsapp.svg";

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "5522999999999"; // (22) 99999-9999 formatado sem caracteres especiais
  const message = "Olá! Gostaria de informações sobre os serviços da Serra Jr.";
  
  // Link para WhatsApp Web/Mobile
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <WhatsAppButtonContainer>
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp"
      >
        <img src={WhatsAppIcon} alt="WhatsApp" width={32} height={32} />
      </a>
    </WhatsAppButtonContainer>
  );
};

export default WhatsAppButton;
