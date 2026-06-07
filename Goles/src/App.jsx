import { useState } from 'react'
import './App.css'

import Match from './components/Match'

function App() {
  /* const [count, setCount] = useState(0)

  const [conteo, setConteo] = useState(false)
  const [conteoTexto, setConteoTexto] = useState('...Esperando')

  return (
    <>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

        <button
        type="button"
          className="counter"
        onClick={() => setConteo(estadoPrevio => !estadoPrevio)}
        >
          Estado de Conteo: {conteo ? 'verdadero' : 'falso'} //Operador Ternario
        </button>
        
        {conteo && <p>El conteo está activo</p>}

        <button
        type="button"
          className="counter"
        onClick={() => setConteoTexto('Texto Cambiado')}
        >
          Cambiar texto
        </button>

        Texto en pantall {conteoTexto}
    </>
  ) */

    return (
      <>
        <Match />
      </>
    )
}

export default App
