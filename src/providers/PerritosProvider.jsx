import React, { useState } from 'react'
import { PerritosContext } from './context'
import { getPerritos, getListaRazas } from '../services/PerritosService';

function PerritosProvider({ children }) {
    const [perritos, setPerritos] = useState([]);
    const [razas, setRazas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const cargarPerritos = () => {
        setLoading(true)
        setError(null)
        getPerritos()
            .then((response) => setPerritos(response))
            .catch((e) => setError(e))
            .finally(() => {
                setLoading(false)
            })
    }

    const cargarRaza = () => {
        setLoading(true)
        setError(null)
        getListaRazas()
        .then((response) => setRazas(response))
        .catch((e) => setError(e))
        .finally(() => {
            setLoading(false)
        })
    }
    const globalState = { cargarPerritos, cargarRaza, perritos, razas, loading, error }
    return (
        <PerritosContext.Provider value={globalState}>{children}</PerritosContext.Provider>
    )
}

export default PerritosProvider
