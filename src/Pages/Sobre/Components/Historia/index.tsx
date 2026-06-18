import React from "react"
import Membros from '../../../../Assets/SobreNos/membros-1.webp'
import Membros2 from '../../../../Assets/SobreNos//membros-2.webp'
import Membros3 from '../../../../Assets/SobreNos//membros-3.jpeg'

import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import './swiper.css'

const Historia: React.FC = () => {
    const content = [
        {
            id: 1,
            texto: "A Serra Jr. Engenharia, é uma Empresa Júnior vinculada ao Instituto Politécnico da Universidade\
            do Estado do Rio de Janeiro, localizada em Nova Friburgo. Tem como escopo a prestação de serviços\
            como prototipagem, automação, desenho técnico industrial, projeto e manutenção de equipamentos e o\
            desenvolvimento de websites e sistemas web.",
            image: Membros3,
            caption: "Time de 2026"
        },
        {
            id: 2,
            texto: "Tem como membros alunos dos cursos de Engenharia Mecânica e de Computação atuando em regime de voluntariado, determinados a adquirir experiência colocando seus conhecimentos em prática, com o objetivo de trazer inovação e excelência ao mercado. Além disso, conta com o suporte e orientação dos professores doutores e técnicos da instituição.",
            image: Membros2,
            caption: "Time de 2024"
        },
        {
            id: 3,
            texto: "O faturamento é integralmente destinado à manutenção financeira da empresa e para o desenvolvimento técnico e intelectual de seus membros, com cursos, treinamentos ou outras oportunidades que contribuam para a capacitação profissional, além das vivências experienciadas na Universidade.",
            image: Membros,
            caption: "Time de 2023"
        }
    ]

    return (
        <div className="flex flex-col justify-center items-center w-[1000px] max-w-full my-24 relative max-[1100px]:my-12">
            <h1 className="text-serra-dark text-4xl font-bold m-0">NOSSA HISTÓRIA</h1>
            <hr className="m-0 w-[400px] max-w-[80%] h-[5px] bg-serra-orange border-none" />
            <div className="w-[1000px] h-[420px] m-5 rounded-xl mb-5 bg-serra-dark max-[1100px]:w-[90%] max-[1100px]:h-auto">
                <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    className="w-full h-full max-[1100px]:h-auto"
                >
                    {content.map((item) => (
                        <SwiperSlide key={item.id}>
                            <div className="flex items-center justify-center gap-5 w-full h-full max-[1100px]:flex-col-reverse max-[1100px]:px-4 max-[1100px]:pb-10 max-[1100px]:gap-4">
                                <p className="font-semibold text-lg text-justify w-[400px] shrink-0 text-white m-0 max-[1100px]:w-full max-[1100px]:text-sm">
                                    {item.texto}
                                </p>
                                <div className="flex flex-col items-center gap-2 shrink-0">
                                    <img src={item.image} alt="Membros Serra Jr." className="rounded-xl w-[420px] h-[310px] object-cover max-[1100px]:w-full max-[1100px]:h-auto max-[1100px]:max-h-[260px]" />
                                    <span className="text-[#a0aec0] text-[13px] font-medium tracking-[0.5px] uppercase">{item.caption}</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Historia