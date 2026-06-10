import WhatsAppIcon from "../../Assets/Global/whatsapp.svg";

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "5522999999999";
  const message = "Olá! Gostaria de informações sobre os serviços da Serra Jr.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-[30px] right-[30px] z-[999] animate-wa-fade-in max-[768px]:bottom-5 max-[768px]:right-5">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp"
        className="flex items-center justify-center w-[60px] h-[60px] bg-gradient-to-br from-[#25d366] to-[#20ba5c] rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 max-[768px]:w-[55px] max-[768px]:h-[55px]"
      >
        <img
          src={WhatsAppIcon}
          alt="WhatsApp"
          width={32}
          height={32}
          style={{ filter: "brightness(0) invert(1)" }}
          className="max-[768px]:w-7 max-[768px]:h-7"
        />
      </a>
    </div>
  );
};

export default WhatsAppButton;
