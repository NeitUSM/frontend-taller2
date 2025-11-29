import React, { useContext, useEffect } from 'react'
import { PersonajesContext } from '../providers/context';
import { ProgressSpinner } from 'primereact/progressspinner';
import PersonajesTable from '../components/PersonajesTable';

function PersonajesContainer() {
    const { cargarPersonajes, personajes, loading } = useContext(PersonajesContext);
    useEffect(() => {
        cargarPersonajes();
    }, [])
    if (loading){
        return <ProgressSpinner></ProgressSpinner>
    }
    return (
        <PersonajesTable personajes={personajes}></PersonajesTable>
    )
}

export default PersonajesContainer
