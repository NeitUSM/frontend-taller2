import React from 'react'
import { ListBox } from 'primereact/listbox'
import { Panel } from 'primereact/panel'

function RazasListBox({razas}) {
    return (
        <Panel header="Razas disponibles en la API">
            <ListBox
                options={razas}
                listStyle={{ maxHeight: '400px' }}
                className="w-full"
            />
        </Panel>
    )
}

export default RazasListBox
