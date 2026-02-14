

import { createContext } from 'react';
import './App.css'
import Componente from './components/Componente';
import Destruturando from './components/Destruturando';
import SecondComponent from './components/SecondComponent';
import State from './components/State';
import Context from './components/Context';

  //-1 VARIAVEIS
  const name: string = "joao";
  const age: number = 30;

//FUNCOES 

const userGreeting = (name: string): string => {
  return `Olá, ${name}! Bem-vindo ao TypeScript com React!`;
}

//9- CONTEXT
interface IAppContext{

  language: string;
  framework: string;
  projects: number;
}

export const AppContext = createContext<IAppContext | null>(null);

function App() {
  
  
  //CONTEXT
  const contextValue: IAppContext = {
    language: 'TypeScript',
    framework: 'React',
    projects: 5
  }
  return (
    <AppContext.Provider value={contextValue}>
      <>
      <h1>TypeScript com React</h1>
      <h1>nome {name}</h1>
      <p>age: {age}</p>
      <hr />
        <h2>{userGreeting(name)}</h2>
        <hr />

        <Componente/>
        <hr />
        <SecondComponent name = "Maria"/>
        <Destruturando 
        title="Vai corithians" content='Corithians time do nu mettal'
        commentQty={10}
        tags={['corinthians', 'timão', 'vai corinthians']}/> 

        <hr />
        <State/>
        <Context/>
      </>
    </AppContext.Provider>


  )
} 

export default App
