
import './App.css'
import Boton from './components/boton'
import Button from './components/Button'

function App() {
  return(
    <>
      <Boton mensaje="Buenos dias" nombre="Carlos"/>
      <Boton mensaje="Buenas tardes" nombre="Maria"/>
      <Boton mensaje="Buenas noches" nombre="Juan"/>
      <Button/>
    </>
  )
}

export default App