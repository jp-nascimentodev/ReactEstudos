import { useState, useRef } from "react"
import "./Game.css"

const Game = ({verifyLetter, pickedWord,pickedCategory, letters, guessedLetters, wrongLetters,guess, score}) => {
  
  const [letter, setLetter] = useState("")
  const letterInputRef = useRef(null)
  const handleSubmit = (e) =>{
    e.preventDefault()

    verifyLetter(letter)
    setLetter("")

    letterInputRef.current.focus()
  }
  
  return (
    <div className="game">
      <p className="points">
        <span>Score: {score}</span>
      </p>
      <h1>Advinha a palavra:</h1>
      <h3 className="tip">
        Dica sobre a palavra: <span>{pickedCategory}</span>
      </h3>
      <p>Voce ainda tem {guess} tentativas</p>
      <div>

    </div>

      <div className="wordContainer">

        {letters.map((letter, i)  =>(
          guessedLetters.includes(letter) ? 
          (<span key={i} className="letter" >{letter}</span>)
          :
          (<span key={i} className="blankSquare"></span>)
        ))}

      </div>

      <div className="letterContainer">
        <p>Tente advinhar uma letra da palavra</p>
        <form onSubmit={handleSubmit}>
          <input type="text" name="letter" maxLength="1" required onChange={(e) => setLetter(e.target.value)} value={letter} ref={letterInputRef}/>
          
          <button>Jogar</button>
        </form>

        <div className="wrongLetterContainer">
          <p>Letras ja utilizadas:</p>
          {wrongLetters.map((letter,i) => (
            <span key= {i}> {letter}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Game