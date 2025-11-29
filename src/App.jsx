import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import UbicacionesContainer from './containers/UbicacionesContainer'
import PersonajesContainer from './containers/PersonajesContainer'
import { Menubar } from 'primereact/menubar';
import HomeContainer from './containers/HomeContainer';
//import PedidosContainer from './containers/PedidosContainer'

function App() {
  const items = [
    {
      label: 'Home',
      url: "/"
    },
    {
      label: 'Api',
      url: "/api"
    },
  ]

  return (
    <div className="container-fluid">
      <div className="row">
        <Menubar model={items}></Menubar>
      </div>
      <div className="row mt-3">
        <Routes>
          <Route path="/" element={<HomeContainer></HomeContainer>}></Route>
          <Route path="/api" element={<PersonajesContainer></PersonajesContainer>}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
