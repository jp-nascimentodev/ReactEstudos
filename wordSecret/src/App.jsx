
//CSS
import './App.css'
//REACT
import { useState,useCallback,useEffect } from 'react'
//DATA
import { wordsList } from './data/word'
//COMPONENTES
import StartScreen from './components/StartScreen'
import Game from './components/Game'
import GameOver from './components/GameOver'


const stages = [
  {id: 1, name: "start"},
  {id: 2, name : "game"},
  {id: 3, name: "end"}
]


function App() {
  
  const[gameState, setGameState] = useState(stages[0].name)
  const[words] = useState(wordsList)
  const[pickedWord, setPickedWord] = useState("")
  const[pickedCategory, setPickedCategory] = useState("") 
  const[letters, setLetters] = useState("") 
  const[guessedLetters, setGuessedLetters] = useState([])
  const[wrongLetters, setWrongLetters] = useState([])
  const[guess,setGuess] = useState(3)
  const[score, setScore] = useState(50)

 

 const pickedWordCategory =() =>{
  //Escolhendo a cateogria aletoriamente
    const categories = Object.keys(words)
    const category = categories[Math.floor((Math.random() * Object.keys(categories).length))]

    

    const word = words[category][Math.floor(Math.random() * Object.keys(categories).length)]
    

    return {word,category}
 }
 
 
  //COMECO DO JOGO
  const startGame = ()=> {

    clearLetterStages()


    //funcao para picke word and pick category
     const {word, category} = pickedWordCategory()
     console.log(word, category)

     // transforma palavra em array de letras
     let wordLetters = [...word]
     wordLetters = wordLetters.map((l) => l.toLowerCase()) 
     console.log(wordLetters)
    //FIll stages 
    setPickedWord(word)
    setPickedCategory(category)
    setLetters(wordLetters)

    setGameState(stages[1].name)
  }

  //[ROCESSO DE LEITURA DA ENTRADA
  const verifyLetter = (letter ) =>{
    const normalize = letter.toLowerCase()

    //Checar se a letra ja foi utilizada

    if(guessedLetters.includes(normalize) || wrongLetters.includes(normalize)){
      return
    }

    //
    if(letters.includes(normalize)){
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters, normalize
      ])
    }else{
      setWrongLetters((actualWrongLetters) =>[
        ...actualWrongLetters,
        normalize
      ]
      )
      setGuess((actualGuess) => actualGuess - 1)
    }
  }


  const clearLetterStages = () =>{
    setGuessedLetters([])
    setWrongLetters([])
  }

  useEffect(()=> {
    //reset states
    if(guess <=0){
      clearLetterStages()
      setGameState(stages[2].name)
      setGuess(3)
    }


  }, [guess])


  //CHECAGEM DE  VITORIA
  useEffect(() =>{
    const uniqueLettes = [... new Set(letters)]

    if(guessedLetters.length == uniqueLettes.length){
      setScore((actualScore) => actualScore += 100)
      //reinicio do jogo
      startGame()
    }

  }, [guessedLetters,letters, startGame]
)

  //REINICIAR O JOGO

  const retry = ()=>{
    setGameState(stages[0].name)
    setScore(0)

  }

  return (
    <>
      <div className='app'>
        {gameState == "start" && <StartScreen starGame={startGame}/>}
        {gameState == "game" && <Game verifyLetter = {verifyLetter}  pickedWord= {pickedWord} pickedCategory = {pickedCategory} letters = {letters}
          guessedLetters ={guessedLetters} wrongLetters ={wrongLetters} guess = {guess} score ={score}
        />}
        {gameState == "end" && <GameOver retry={retry} score={score}/>}
      </div>
    </>
  )
}

export default App
