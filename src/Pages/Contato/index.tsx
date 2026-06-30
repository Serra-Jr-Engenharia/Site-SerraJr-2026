import React, { useState } from "react";
import Banner from "./Components/Banner";
import GearsBackground from '../../Pages/Home/Components/Gears/GearsBackground';

import agenda from "../../Assets/Contact/agenda.svg";
import email from "../../Assets/Contact/email.svg";
import telefone from "../../Assets/Contact/telefone.svg";
import localizacao from "../../Assets/Contact/localizacao.svg";
import emailjs from "@emailjs/browser";

import Slider from "../../Components/Slider";
import Mapa from "./Components/Map/index";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

function requireEnv(key: string): string {
  const val = (import.meta as any).env?.[key];
  if (!val) throw new Error(`Variável de ambiente ausente: ${key}`);
  return val;
}

const SERVICE_ID = requireEnv("VITE_EMAILJS_SERVICE_ID");
const TEMPLATE_ID = requireEnv("VITE_EMAILJS_TEMPLATE_ID");
const PUBLIC_KEY = requireEnv("VITE_EMAILJS_PUBLIC_KEY");

const DATA = [
  {
    image: localizacao,
    text: "Rua Bonfim n°25 - Vila Amelia, Nova Friburgo - RJ, 28625-570",
  },
  {
    image: telefone,
    text: "(22) 99998-8267",
  },
  {
    image: email,
    text: "serrajr@iprj.uerj.br",
  },
  {
    image: agenda,
    text: "Horário de atendimento: Segunda a Sexta, das 09hrs às 17hrs.",
  },
];

const Contato: React.FC = () => {
  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Partial<FormValues>>({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const errors: Partial<FormValues> = {};

    if (!formValues.name.trim()) {
      errors.name = "O nome é obrigatório.";
    }

    if (!formValues.email.trim()) {
      errors.email = "O e-mail é obrigatório.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      errors.email = "Digite um e-mail válido.";
    }

    const onlyDigits = formValues.phone.replace(/\D/g, "");
    if (!onlyDigits) {
      errors.phone = "O telefone é obrigatório.";
    } else if (!/^\d{10,11}$/.test(onlyDigits)) {
      errors.phone = "Digite um telefone válido (somente números).";
    }

    if (!formValues.message.trim()) {
      errors.message = "A mensagem é obrigatória.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || sending) return;

    setSending(true);

    const templateParams = {
      name: formValues.name,
      time: new Date().toLocaleString("pt-BR"),
      cellphone: formValues.phone.replace(/\D/g, ""),
      message: formValues.message,
      reply_to: formValues.email,
      email: formValues.email,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });
      setFormValues({ name: "", email: "", phone: "", message: "" });
      alert("Email enviado com sucesso");
    } catch (err: any) {
      console.error("EmailJS error:", err);
      const msg = err?.text || err?.message || "Ocorreu um erro desconhecido.";
      alert(`Erro ao enviar email: ${msg}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="text-white flex flex-col justify-center items-center"
      style={{
        background:
          "linear-gradient(to right bottom, rgba(4, 173, 215, 0.1) 42%, rgba(253, 99, 0, 0.1) 70%)",
      }}
    >
      <Banner />
      <GearsBackground />
      <div className="flex items-center justify-between w-[60%] my-[5%] max-[1100px]:flex-col max-[1100px]:items-center max-[1100px]:justify-center max-[1100px]:mb-12">
        <div className="flex flex-col">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-center items-start p-5 w-[500px] max-[600px]:w-[350px] max-[450px]:w-[250px]"
          >
            <input
              type="text"
              name="name"
              placeholder="Nome Completo"
              value={formValues.name}
              onChange={handleChange}
              className="w-[450px] py-2.5 my-2.5 border-b-2 border-b-gray-800 bg-transparent text-gray-800 placeholder-gray-500 text-base outline-none max-[1100px]:w-[500px] max-[600px]:w-[350px] max-[450px]:w-[250px]"
            />
            {formErrors.name && (
              <span style={{ color: "red" }}>{formErrors.name}</span>
            )}

            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={formValues.email}
              onChange={handleChange}
              className="w-[450px] py-2.5 my-2.5 border-b-2 border-b-gray-800 bg-transparent text-gray-800 placeholder-gray-500 text-base outline-none max-[1100px]:w-[500px] max-[600px]:w-[350px] max-[450px]:w-[250px]"
            />
            {formErrors.email && (
              <span style={{ color: "red" }}>{formErrors.email}</span>
            )}

            <input
              type="tel"
              name="phone"
              placeholder="Telefone"
              value={formValues.phone}
              onChange={handleChange}
              className="w-[450px] py-2.5 my-2.5 border-b-2 border-b-gray-800 bg-transparent text-gray-800 placeholder-gray-500 text-base outline-none max-[1100px]:w-[500px] max-[600px]:w-[350px] max-[450px]:w-[250px]"
            />
            {formErrors.phone && (
              <span style={{ color: "red" }}>{formErrors.phone}</span>
            )}

            <textarea
              name="message"
              placeholder="Mensagem"
              rows={1}
              value={formValues.message}
              onChange={handleChange}
              className="w-[450px] py-2.5 my-2.5 border-b-2 border-b-gray-800 bg-transparent text-gray-800 placeholder-gray-500 text-base outline-none resize-none max-[1100px]:w-[500px] max-[600px]:w-[350px] max-[450px]:w-[250px]"
            />
            {formErrors.message && (
              <span style={{ color: "red" }}>{formErrors.message}</span>
            )}

            <button
              type="submit"
              disabled={sending}
              className="self-start max-[1100px]:self-center w-[60%] mt-2.5 p-2.5 bg-black text-white border-none rounded-lg text-base cursor-pointer transition-all duration-300 hover:bg-gradient-to-br hover:from-[rgb(7,38,70)] hover:to-serra-cyan hover:scale-[1.01]"
            >
              {sending ? "Enviando..." : "Enviar"}
            </button>
          </form>
        </div>

        <div className="flex justify-center items-center flex-col h-full w-[500px] gap-5 max-[600px]:w-[350px] max-[450px]:w-[250px]">
          {DATA.map((data, idx) => (
            <div key={idx} className="flex w-full justify-start">
              <img src={data.image} className="w-10 mr-3" />
              <p className="text-black m-0">{data.text}</p>
            </div>
          ))}
        </div>
      </div>
      <Mapa />
      <Slider />
    </div>
  );
};

export default Contato;
