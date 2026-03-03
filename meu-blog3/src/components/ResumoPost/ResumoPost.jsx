import'./ResumoPost.css'

function ResumoPost ({ resumo, leituraMinutos}) {
    return(
        <section className='resumo-post'>
            <p>{resumo}</p>
            <small> leitura: {leituraMinutos} min </small>
        </section>
    )
}

export default ResumoPost