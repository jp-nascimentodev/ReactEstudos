import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CounterContextProvider } from './Context/CounterContext.jsx'
import { TitleColorContextProvider } from './Context/TitleContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    //Criando Provider
    <CounterContextProvider>
      <TitleColorContextProvider>
        <App />
      </TitleColorContextProvider>

    </CounterContextProvider>
  </StrictMode>,
)
