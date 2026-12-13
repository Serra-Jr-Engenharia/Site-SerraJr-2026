import React from 'react'

interface ContactInfo {
  icon: string
  label: string
  value: string
}

const DATA: ContactInfo[] = [
  {
    icon: 'location_on',
    label: 'ENDEREÇO',
    value: 'Rua Bonfim n°25 — Vila Amelia, Nova Friburgo - RJ, 28625-570',
  },
  {
    icon: 'call',
    label: 'TELEFONE',
    value: '(22) 99998-8267',
  },
  {
    icon: 'mail',
    label: 'E-MAIL',
    value: 'serrajr@iprj.uerj.br',
  },
  {
    icon: 'schedule',
    label: 'HORÁRIO',
    value: 'Segunda a Sexta, das 09h às 17h',
  },
]

const InfoCards: React.FC = () => {
  return (
    <div className="bg-primary-fixed border-4 border-black shadow-brutalist-1 p-6">
      <h3 className="font-black uppercase text-sm tracking-wider text-primary mb-5">
        Informações
      </h3>
      <div className="flex flex-col gap-5">
        {DATA.map((item) => (
          <div key={item.icon} className="flex items-start gap-3">
            <span className="shrink-0 w-9 h-9 bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary-container text-lg">
                {item.icon}
              </span>
            </span>
            <div>
              <p className="font-black uppercase text-[10px] tracking-wider text-on-surface-variant mb-0.5">
                {item.label}
              </p>
              <p className="text-sm font-bold text-primary leading-tight">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InfoCards
