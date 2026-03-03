
import './AutorCard.css'

function AutorCard ({ nome, bio, online, imagens}) {
    const statusTexto = online ? '🟢 Online' : '🔴 Offline'

    return (
        <section className = "autor-card"> 
        <img src={imagens} alt={`Avatar de ${nome}`} className='autor-imagem' />
        <h2>
            {nome} <span className={`status-dot ${online? 'online' : 'Offline'}`} /> 
        </h2>
        <p>{bio}</p>
        <small>{statusTexto}</small>
        </section> 
    )
    }
    export default AutorCard
