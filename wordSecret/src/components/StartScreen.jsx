import './StartScreen.css'

const StartScreen = ({starGame}) => {
  return (
    <div className='start'>
        <h1>Secreet Word</h1>
        <p>Clique no botao abaixo para jogar</p>
        <button onClick={starGame}> Start </button>
    </div>
  )
}

export default StartScreen