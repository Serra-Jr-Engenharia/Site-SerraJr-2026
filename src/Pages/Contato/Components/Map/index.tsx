import React from 'react'

const Mapa: React.FC = () => {
  return (
    <div className="flex-1 border-4 border-black shadow-brutalist-1 overflow-hidden">
      <iframe
        width="100%"
        height="100%"
        id="gmap_canvas"
        src="https://maps.google.com/maps?q=Rua+Bonfim+n%C2%B025+-+Vila+Amelia,+Nova+Friburgo+-+RJ,+28625-570&t=&z=17&ie=UTF8&iwloc=&output=embed"
        className="m-0 border-0"
        title="Localização da Serra Jr"
      />
    </div>
  )
}

export default Mapa
