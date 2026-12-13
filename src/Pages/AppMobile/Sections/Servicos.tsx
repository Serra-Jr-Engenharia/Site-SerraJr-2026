import React from "react";
import GridMotionLayer from "../../../Components/GridMotionLayer";

interface ServiceCard {
  prompt: string;
  headerColor: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
}

const services: ServiceCard[] = [
  {
    prompt: "npm run start:ios-android",
    headerColor: "bg-secondary-container",
    icon: "smartphone",
    title: "Aplicativos iOS e Android",
    description:
      "Apps nativos e híbridos para as duas maiores plataformas mobile do mercado. Acesso completo a recursos do dispositivo como câmera, GPS, notificações e biometria, com performance de verdade.",
    items: ["Nativo e Híbrido", "Acesso a Hardware"],
  },
  {
    prompt: "npm run start:pwa",
    headerColor: "bg-secondary-fixed-dim",
    icon: "install_mobile",
    title: "Progressive Web Apps",
    description:
      "PWAs que combinam o melhor dos apps e da web. Funcionam offline, instalam direto do navegador e rodam em qualquer dispositivo, sem passar pelas lojas de aplicativos.",
    items: ["Funciona Offline", "Instalação Direta"],
  },
  {
    prompt: "npm run start:ui-ux",
    headerColor: "bg-primary-fixed",
    icon: "design_services",
    title: "UI/UX Mobile",
    description:
      "Design de interface focado na experiência mobile. Telas intuitivas, gestos naturais e navegação fluida que seguem as diretrizes do Material Design e da Human Interface Guidelines.",
    items: ["Material Design", "Human Interface"],
  },
  {
    prompt: "npm run start:publish",
    headerColor: "bg-surface-variant",
    icon: "storefront",
    title: "Publicação nas Lojas",
    description:
      "Cuidamos de todo o processo de publicação na App Store e Google Play. Desde o cadastro de desenvolvedor até a aprovação, mantemos seu app disponível para milhões de usuários.",
    items: ["App Store", "Google Play"],
  },
];

const Servicos: React.FC = () => {
  return (
    <section
      aria-label="Serviços de app mobile"
      id="servicos"
      className="py-24 px-margin-mobile desktop:px-margin-desktop bg-surface-container-highest border-y-6 border-black relative overflow-hidden"
    >
      <div className="absolute inset-0 graph-paper-bg opacity-30 z-0" />
      <GridMotionLayer variant="graph" />
      <div
        className="absolute top-8 right-8 desktop:top-16 desktop:right-16 z-0 flex flex-col gap-2 font-mono text-[10px] text-black/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span>{'{ "platform": "mobile" }'}</span>
        <span>POST /api/v1/app/build</span>
        <span>OS: iOS 17+ / Android 13+</span>
        <span>Content-Type: application/json</span>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="brutalist-card bg-primary p-0 overflow-hidden">
          <div className="bg-primary-container border-b-6 border-black flex items-center gap-3 px-4 py-3">
            <div className="flex gap-2">
              <span className="w-4 h-4 bg-secondary-container border-2 border-black" />
              <span className="w-4 h-4 bg-serra-orange-light border-2 border-black" />
              <span className="w-4 h-4 bg-primary-fixed border-2 border-black" />
            </div>
            <div className="flex-1 text-center font-mono text-sm desktop:text-base text-secondary-container font-bold tracking-tight">
              <span className="text-primary-fixed">SERRA_APP</span>
              <span className="text-surface-variant"> — </span>
              <span className="text-secondary-container">[index.tsx]</span>
            </div>
            <div className="hidden desktop:flex items-center gap-2">
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                minimize
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                crop_square
              </span>
              <span className="material-symbols-outlined text-white text-base border-2 border-white px-0.5">
                close
              </span>
            </div>
          </div>

          <div className="bg-surface-variant border-b-4 border-black px-4 py-2 flex gap-2 overflow-x-auto">
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              phone_iphone
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              android
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              code
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              design_services
            </span>
            <span className="material-symbols-outlined text-black text-xl border-2 border-black p-1 bg-background">
              bug_report
            </span>
          </div>

          <div className="bg-primary p-6 desktop:p-10">
            <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-background border-4 border-black shadow-brutalist-1 hover:shadow-brutalist-2 hover:-translate-y-0.5 transition-transform duration-200 flex flex-col overflow-hidden"
                >
                  <div
                    className={`${service.headerColor} border-b-4 border-black px-4 py-3 flex items-center gap-3`}
                  >
                    <span className="font-mono text-xs text-black font-bold shrink-0">
                      <span className="text-primary">$</span> {service.prompt}
                    </span>
                  </div>

                  <div className="px-6 pt-5 flex justify-between items-center">
                    <h3 className="font-black text-xl text-black uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-4xl text-black"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {service.icon}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-base text-on-surface-variant mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3 border-t-4 border-black pt-4 mt-auto">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 font-mono text-sm text-black"
                        >
                          <span className="text-primary font-bold shrink-0">
                            {"//"}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-sm desktop:text-base">
              <p className="text-secondary-container">
                <span className="text-primary-fixed">serra@app</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="text-white">npm run build</span>
              </p>
              <p className="text-white mt-1">
                <span className="text-secondary-container">
                  Build success. App deployed to stores.
                </span>
              </p>
              <p className="text-secondary-container mt-3">
                <span className="text-primary-fixed">serra@app</span>
                <span className="text-surface-variant">:</span>
                <span className="text-secondary-container">~</span>
                <span className="text-surface-variant">$ </span>
                <span className="inline-block w-4 h-5 bg-secondary-container align-middle animate-pulse" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicos;
