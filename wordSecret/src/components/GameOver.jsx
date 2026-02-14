import "./GameOver.css"

const GameOver = ({retry, score}) => {
  return (
    <div>
      <h1>FIM DE JOGO</h1>
      <h2>
        A sua pontuacao foi de : <span> {score} </span>
      </h2>
       <button onClick={retry}>Resetar o jogo</button>

    </div>
  )
}

export default GameOver