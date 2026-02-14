import './App.css'
import Myform from './components/Myform'

function App() {
  

  return (
    <>
      <div>
        <h2>Forms</h2>

        <Myform user ={{name: 'josias', email: 'josia@gmail.com'}}/>
      </div>
      
    </>
  )
}

export default App
