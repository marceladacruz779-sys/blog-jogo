
import './App.css'
import TituloPost from './components/TituloPost/TituloPost'
import AutorCard from './components/AutorCard/AutorCard'
import ResumoPost from './components/ResumoPost/ResumoPost'
import imagemXbox from './assets/img/IMG_2725.jpg'

function App() {


  return (
    <>
     <main className='app'>
      <TituloPost
      titulo= "Top 5 jogos de Xbox para jogar hoje "
      subtitulo= "Sugestão para quem curte corrida, tiro e aventura no Game Pass"
      />

      <p className='exemplo-termario'>{`{online ? '🟢 Online' : '🔴 Offline} `} </p>

       <AutorCard
        nome="Master Chief"
        bio="Jogador focado em Halo Infinite e desafios semanais."
        online={false}
        imagem={imagemXbox}
      />
      <br />
      <AutorCard
        nome="Forza Racer"
        bio="Curte corridas, tuning e campeonatos no Forza Horizon 5."
        online={true}
        imagem={imagemXbox}
      />

      <ResumoPost
        resumo="Lista rápida com títulos de Xbox para diferentes estilos, do competitivo ao modo história."
        leituraMinutos={6}
      />

     </main>
    </>
  )
}

export default App
