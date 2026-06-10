import TypewriterComponent from 'typewriter-effect';

const TypeWriterEffect = () =>{
    return(
        <div className="w-full">
            <TypewriterComponent 
                onInit={(typewriter) => {
                    typewriter.typeString('Engrenando ideias, inovando o mercado.')
                    .pauseFor(2000)
                    .deleteAll()
                    .start()
                    
                }}

                options={{
                    wrapperClassName: "writer-home",
                    cursorClassName: 'writer-cursor',
                    loop: true
                }}
            
            />
        </div>
    )
}

export default TypeWriterEffect