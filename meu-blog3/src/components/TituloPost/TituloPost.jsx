import './TituloPost.css'

    function TituloPost({titulo, subtitulo}){
        return(
            <section className='titulo-post'>
                <p>{titulo}</p>
                <p>{subtitulo}</p>
            </section>
        )
    }

    export default TituloPost