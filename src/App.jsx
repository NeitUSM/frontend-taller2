import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import UbicacionesContainer from './containers/UbicacionesContainer'
import PersonajesContainer from './containers/PersonajesContainer'
import { Menubar } from 'primereact/menubar';
//import PedidosContainer from './containers/PedidosContainer'

function App() {
  const items = [
    {
      label: 'Personajes',
      url: "/"
    },
    {
      label: 'Ubicaciones',
      url: "/ubicaciones"
    },
  ]

  return (
    <div className="container-fluid">
      <div className="row">
        <Menubar model={items}></Menubar>
      </div>
      <div className="row mt-3">
        <Routes>
          <Route path="/" element={<PersonajesContainer></PersonajesContainer>}></Route>
          <Route path="/ubicaciones" element={<UbicacionesContainer />}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
