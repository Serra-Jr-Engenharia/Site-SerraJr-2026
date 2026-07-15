import React from 'react'
import HeroSection from './Components/Banner'
import Form from './Components/Form'
import InfoCards from './Components/InfoCards'
import Mapa from './Components/Map'

const Contato: React.FC = () => {
  return (
    <div aria-label="Contato" className="bg-background text-black flex flex-col w-full">
      <section className="w-full diagonal-stripe-bg py-20 px-margin-mobile min-[1101px]:px-margin-desktop border-b-[6px] border-black">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
          <HeroSection />
          <div className="w-full grid grid-cols-1 min-[1101px]:grid-cols-2 gap-gutter">
            <Form />
            <div className="flex flex-col gap-gutter min-h-0">
              <InfoCards />
              <Mapa />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contato
