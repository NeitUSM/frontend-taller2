import React, { useRef, useState } from 'react'
import PedidosContext from './context'

function PedidosProvider({children}) {
    const toast = useRef(null);
    const [pedidos, setPedidos] = useState([]);
    const createPedido = (pedido) => {
        //Si quiero guardar en una api llamo al servicio
        //y despues actualizo el state
        setPedidos([...pedidos, pedido]);
    }

    const removePedido = (pedido) =>{
        //1. Si quiero eliminar en un origen externo, llamo a la
        //api para eliminar y luego actualizo el state
        //2. Eliminar con una key unica
        setPedidos(pedidos.filter(p=>p.id !== pedido.id))

    }

    const loadPedidos = () => {
        //Llamar a la operacion get de la api
    }

    const globalState = {pedidos , createPedido, removePedido, loadPedidos, toast};
    return (
        <PedidosContext.Provider value={globalState}>{children}</PedidosContext.Provider>
    )
}

export default PedidosProvider