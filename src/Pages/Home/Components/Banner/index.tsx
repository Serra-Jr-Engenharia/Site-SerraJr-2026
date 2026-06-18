import React from 'react'

import TypeWriterEffect from './TypeWriterEffect'

import background from '../../../../Assets/Global/bannerOnda.png'

const Banner: React.FC = () =>{
    return(
        <div
          className="bg-cover bg-bottom bg-no-repeat flex flex-row justify-around flex-wrap w-full h-[60vh] max-[1100px]:h-[40vh]"
          style={{ backgroundImage: `url(${background})` }}
        >
            <div className="block justify-left flex-col w-[55%] text-left mr-[20%] mt-[9%] max-[1100px]:w-[80%] max-[1100px]:pl-5">
                <TypeWriterEffect />
            </div>
        </div>
    )
}

export default Banner