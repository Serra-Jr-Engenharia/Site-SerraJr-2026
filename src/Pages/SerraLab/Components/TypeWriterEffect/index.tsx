import TypewriterComponent from 'typewriter-effect';

const TypeWriterEffect = () =>{
    return(
        <div className="w-full h-fit">
            <TypewriterComponent 
                onInit={(typewriter) => {
                    typewriter.typeString('Transformando ideias em realidade')
                    .pauseFor(2000)
                    .deleteAll()
                    .start()
                    
                }}

                options={{
                    wrapperClassName: "writer",
                    cursorClassName: 'writer-cursor',
                    loop: true
                }}
            
            />
        </div>
    )
}

export default TypeWriterEffect
