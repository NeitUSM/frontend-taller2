import React from 'react'
import { ListBox } from 'primereact/listbox'
import { Panel } from 'primereact/panel'

function RazasListBox({razas}) {
    return (
        <Panel header="Razas Disponibles">
            <ListBox
                options={razas}
                filter
                listStyle={{ maxHeight: '400px' }}
                className="w-full"
            />
        </Panel>
    )
}

export default RazasListBox
