import React, { useContext, useEffect } from 'react'
import { PersonajesContext } from '../providers/context';
import { ProgressSpinner } from 'primereact/progressspinner';
import PersonajesTable from '../components/PersonajesTable';
import { Message } from 'primereact/message';

function PersonajesContainer() {
    const { cargarPersonajes, personajes, loading, error } = useContext(PersonajesContext);
    useEffect(() => {
        cargarPersonajes();
    }, [])
    if (error){
        return <Message text={error?.message} severity='error'></Message>
    }
    if (loading){
        return <ProgressSpinner></ProgressSpinner>
    }
    return (
        <PersonajesTable personajes={personajes}></PersonajesTable>
    )
}

export default PersonajesContainer
