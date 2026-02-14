
import HookuseState from '../components/HookuseState'
import HookuseReduce from '../components/HookuseReduce'
import HookuseEffect from '../components/HookuseEffect'
import HookuseCallback from '../components/HookuseCallback'
//useCONTEXT
import { useContext } from 'react'
import { SomeContext } from '../components/HookuseContext'
import HoouseRef from '../components/HoouseRef'
import HookuseMemo from '../components/HookuseMemo'
import HookuseLayoutEffect from '../components/HookuseLayoutEffect'
import HookCustom from '../components/HookCustom'

const Home = () => {

    const {contextValue} = useContext(SomeContext)


  return (
    <div>
        <HookuseState/>
        <HookuseReduce/>
        <HookuseEffect/> 
        <h2>useContext</h2>
        <p>Valor do context: {contextValue}</p>

        <HoouseRef/>
        <HookuseCallback/>
        <HookuseMemo/>
        <HookuseLayoutEffect/>
        <HookCustom/>
    </div>
  )
}

export default Home