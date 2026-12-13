import React from "react";
import Membros from '../../../../Assets/SobreNos/membros-3.jpeg';
import Membros2023 from '../../../../Assets/SobreNos/membros-1.webp';
import Membros2024 from '../../../../Assets/SobreNos/membros-2.webp';
import GridMotionLayer from '../../../../Components/GridMotionLayer';

const SobreNos: React.FC = () => {
    return (
        <section aria-label="Sobre a Serra Jr. Engenharia" className="relative w-full py-20 px-margin-mobile desktop:px-margin-desktop dot-grid-bg-yellow overflow-hidden">
            <GridMotionLayer variant="dots" />
            <div className="w-full max-w-360 mx-auto relative z-10">
                <div className="grid grid-cols-1 desktop:grid-cols-12 gap-8 items-start">
                    {/* Fotos P&B à esquerda */}
                    <div className="desktop:col-span-5 max-desktop:order-2 flex flex-col gap-6">
                        <div>
                            <div className="brutalist-card relative bg-white p-3 shadow-brutalist-heavy">
                                <div className="washi-tape bg-white/80" aria-hidden="true" />
                                <img
                                    src={Membros}
                                    alt="Equipe Serra Jr. Engenharia"
                                    className="w-full h-auto block border-4 border-black object-cover aspect-4/3"
                                />
                            </div>
                            <div className="bg-primary text-white border-4 border-black px-4 py-1.5 font-black text-sm uppercase inline-block mt-3 shadow-brutalist-1 -rotate-2">
                                Equipe 2026
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <div className="brutalist-card relative bg-white p-2.5 shadow-brutalist-2 -rotate-3">
                                    <div className="washi-tape bg-white/80" aria-hidden="true" />
                                    <img
                                        src={Membros2023}
                                        alt="Equipe Serra Jr. 2023"
                                        className="w-full h-auto block border-4 border-black object-cover aspect-square"
                                    />
                                </div>
                                <div className="bg-primary text-white border-4 border-black px-3 py-1 font-black text-xs uppercase inline-block mt-2 shadow-brutalist-1 -rotate-2">
                                    Equipe 2023
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="brutalist-card relative bg-white p-2.5 shadow-brutalist-2 rotate-3">
                                    <div className="washi-tape bg-white/80" aria-hidden="true" />
                                    <img
                                        src={Membros2024}
                                        alt="Equipe Serra Jr. 2024"
                                        className="w-full h-auto block border-4 border-black object-cover aspect-square"
                                    />
                                </div>
                                <div className="bg-secondary-container text-primary border-4 border-black px-3 py-1 font-black text-xs uppercase inline-block mt-2 shadow-brutalist-1 rotate-2">
                                    Equipe 2024
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Conteúdo à direita */}
                    <div className="desktop:col-span-7 max-desktop:order-1 flex flex-col gap-8">
                        {/* Badge rotacionado */}
                        <div className="relative max-desktop:text-center">
                            <div className="bg-primary text-white border-[6px] border-black px-6 py-3 font-black text-2xl rotate-3 inline-block shadow-brutalist-2">
                                SOBRE A SERRA JR
                            </div>
                        </div>

                        {/* Card branco com texto */}
                        <div className="brutalist-card relative bg-white p-8 shadow-brutalist-3">
                            <div className="washi-tape bg-white/80" aria-hidden="true" />
                            <p className="text-lg desktop:text-xl font-bold leading-relaxed text-black">
                                A Serra Jr. Engenharia é uma{" "}
                                <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.2s" }}>empresa júnior</span>{" "}
                                vinculada à UERJ - Instituto Politécnico do Rio de Janeiro, em Nova Friburgo, com{" "}
                                <span className="highlight-marker highlight-orange" style={{ animationDelay: "0.5s" }}>24 anos</span>{" "}
                                consolidamos nossa marca no mercado entregando{" "}
                                <span className="highlight-marker highlight-yellow" style={{ animationDelay: "0.8s" }}>soluções robustas e de alto impacto</span>{" "}
                                em{" "}
                                <span className="highlight-marker highlight-orange" style={{ animationDelay: "1.1s" }}>Engenharia Mecânica e de Computação</span>.{" "}
                                Trabalhamos com orientação direta de professores especializados, o que nos garante{" "}
                                <span className="highlight-marker highlight-yellow" style={{ animationDelay: "1.4s" }}>rigor técnico e inovação</span>{" "}
                                em cada projeto com um custo até{" "}
                                <span className="highlight-marker highlight-orange" style={{ animationDelay: "1.7s" }}>3x menor</span>{" "}
                                que o mercado tradicional. Cada solução é desenvolvida{" "}
                                <span className="highlight-marker highlight-yellow" style={{ animationDelay: "2s" }}>sob medida</span>{" "}
                                para o seu negócio, com acompanhamento próximo, personalização total e{" "}
                                <span className="highlight-marker highlight-orange" style={{ animationDelay: "2.3s" }}>comprometimento</span>{" "}
                                que grandes consultorias raramente oferecem.
                            </p>
                        </div>

                        {/* Cards INOVAÇÃO e EXCELÊNCIA */}
                        <div className="grid grid-cols-1 desktop:grid-cols-2 gap-6">
                            {/* INOVAÇÃO */}
                            <div className="brutalist-card relative bg-primary text-white p-6 shadow-brutalist-3 transform hover:-translate-y-2 hover:-translate-x-2 transition-all">
                                <div className="washi-tape bg-white/80" aria-hidden="true" />
                                <div className="bg-secondary-container w-16 h-16 border-4 border-black shadow-brutalist-1 flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-primary text-4xl" aria-hidden="true">rocket_launch</span>
                                </div>
                                <h3 className="text-2xl font-black mb-3 uppercase tracking-tight">INOVAÇÃO</h3>
                                <p className="text-base font-bold text-white/90">Não seguimos tendências, nós as construímos. Abordagens não convencionais para problemas clássicos de engenharia.</p>
                            </div>

                            {/* EXCELÊNCIA */}
                            <div className="brutalist-card relative bg-secondary-container text-primary font-black p-6 shadow-brutalist-3 transform hover:-translate-y-2 hover:-translate-x-2 transition-all">
                                <div className="washi-tape bg-white/80" aria-hidden="true" />
                                <div className="bg-primary w-16 h-16 border-4 border-black shadow-brutalist-1 flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-secondary-container text-4xl" aria-hidden="true">workspace_premium</span>
                                </div>
                                <h3 className="text-2xl font-black mb-3 uppercase tracking-tight">EXCELÊNCIA</h3>
                                <p className="text-base font-bold text-primary/90">Padrões rígidos de qualidade em cada linha de código e projeto estrutural entregue.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SobreNos;
