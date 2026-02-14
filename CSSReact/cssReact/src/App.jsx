
import './App.css'
import Mycomponents from './components/Mycomponents'
import Title from './components/Title'
function App() {
    const n = 10
     let name = "Jose"
     let redTitle = false
  return (
    <>
      {/*CSSS Global */}
      <h1>React com Css</h1>
        {/*CSSS de componente */}
      <Mycomponents/>

      {/*CSS INLINE*/}
      <p style={{color: "blue", padding:"25px" , borderTop: "solid red"  }}>Paragrafo do app</p>
    
      {/*CSS INLINE DINAMICO*/}
    
      <h2 style={name == "Jose" ? ({color: "green", backgroundColor : "#000"}) : ({color: "pink"})}>Dinamico</h2>



         {/*CLASSE DInamica*/}
         <h2 className={redTitle ? "red-title" : "title"}>Ola </h2>


         {/*CSS MODULES*/}
         <Title/>
         
    </>


  )
}

export default App
