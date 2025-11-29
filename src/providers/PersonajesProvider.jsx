import React, { useState } from 'react'
import { PersonajesContext } from './context'
import { getPersonajes } from '../services/PersonajesService';

function PersonajesProvider({ children }) {
    const [personajes, setPersonajes] = useState([]);
    const [loading, setLoading] = useState(false);
    const cargarPersonajes = () => {
        setLoading(true)
        getPersonajes()
        .then((response) => setPersonajes(response))
        .finally(() => {
            setLoading(false)
        });
    }
    const globalState = { personajes, cargarPersonajes, loading }
    return (
        <PersonajesContext.Provider value={globalState}>{children}</PersonajesContext.Provider>
    )
}

export default PersonajesProvider
