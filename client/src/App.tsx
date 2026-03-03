import React from "react"
import Formulario from "./Formulario";
import { formsubmit } from "./readApi";

function App() {
  const [mensaje, setMensaje] = React.useState('');
  const readapi = (data: IForm) => {
    formsubmit(data).then(p => setMensaje(p.message)).catch(err => {
      if(err instanceof Error)
        setMensaje(err.message);
      else
        setMensaje('Error al cargar la api');
    });
  }
  return (
    <>
      <Formulario readapi={readapi}/>
      <p>{mensaje}</p>
    </>
  )
}

export default App
