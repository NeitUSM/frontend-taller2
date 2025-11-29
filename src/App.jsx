import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Menubar } from 'primereact/menubar'
import HomeContainer from './containers/HomeContainer'
import PerritosContainer from './containers/PerritosContainer'
//import PedidosContainer from './containers/PedidosContainer'

function App() {
  const items = [
    {
      label: 'Home',
      url: "/"
    },
    {
      label: 'Implementación',
      url: "/implementacion"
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
          <Route path="/implementacion" element={<PerritosContainer/>}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
