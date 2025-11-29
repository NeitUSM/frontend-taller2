import React, { useContext, useState } from 'react'
import { Fieldset } from 'primereact/fieldset';
import { InputText } from 'primereact/inputtext'
import { SelectButton } from 'primereact/selectbutton'
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import PedidosContext from '../providers/context'
import {v4 as uuidv4} from 'uuid'

function PedidosForm() {
    const { toast, createPedido } = useContext(PedidosContext)

    const tipoPedidos = [{ name: "solo", text: "Solo Hamburguesa" }, { name: "combo", text: "Combo" }];
    const mediosPago = [{ name: "efectivo", text: "Efectivo" }, { name: "tarjeta", text: "Tarjeta" }];

    const [nombre, setNombre] = useState("");
    const [tipo, setTipo] = useState(tipoPedidos[0]);
    const [medioPago, setMedioPago] = useState(mediosPago[0]);
    const [total, setTotal] = useState(1);

    const handleRegister = () => {
        const newPedido = { id: uuidv4(), nombre, tipo, medioPago, total }
        createPedido(newPedido)
        toast.current.show({severity:"info", summary:"Registrado"})
    }

    return (
        <Fieldset legend="Registrar Pedido" toggleable>
            <div className="mb-3 d-flex flex-column">
                <InputText value={nombre} onChange={e => setNombre(e.target.value)} placeholder='Nombre'></InputText>
            </div>
            <div className="mb-3">
                <SelectButton
                    options={tipoPedidos}
                    optionLabel="text"
                    value={tipo}
                    onChange={e => setTipo(e.value)}
                />
            </div>
            <div className="mb-3 d-flex flex-column">
                <Dropdown
                    options={mediosPago}
                    optionLabel="text"
                    value={medioPago}
                    onChange={e => setMedioPago(e.value)}
                />
            </div>
            <div className="mb-3 d-flex flex-column">
                <label htmlFor="tipo-select">Total</label>
                <InputNumber value={total} onChange={e => setTotal(e.value)} showButtons min={1} max={50}></InputNumber>
            </div>
            <div className="mb-3">
                <Button severity='info' label='Registrar' onClick={handleRegister}></Button>
            </div>
        </Fieldset>
    )
}

export default PedidosForm
