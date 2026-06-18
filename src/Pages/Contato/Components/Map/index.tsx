import React from "react";

const Mapa: React.FC = () => {
  return (
    <div className="h-[50vh] w-[60%] flex items-center justify-center mb-[7%] max-[500px]:w-[80%] max-[390px]:w-[80%]">
      <iframe
        width="100%"
        height="100%"
        id="gmap_canvas"
        src="https://maps.google.com/maps?q=Rua Bonfim n°25 - Vila Amelia, Nova Friburgo - RJ, 28625-570&t=&z=17&ie=UTF8&iwloc=&output=embed"
        className="m-0 border-0"
      />
    </div>
  );
}

export default Mapa;
