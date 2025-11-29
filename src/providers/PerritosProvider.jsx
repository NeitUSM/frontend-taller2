import React, { useState } from 'react'
import { PerritosContext } from './context'
import { getPerritos, getListaRazas } from '../services/PerritosService';

function PerritosProvider({ children }) {
    const [perritos, setPerritos] = useState([]);
    const [razas, setRazas] = useState([]);
    const [loadingPerritos, setLoadingPerritos] = useState(false);
    const [loadingRaza, setLoadingRaza] = useState(false);
    const [error, setError] = useState(null);
    const cargarPerritos = () => {
        setLoadingPerritos(true)
        setError(null)
        getPerritos()
            .then((response) => setPerritos(response))
            .catch((e) => setError(e))
            .finally(() => {
                setLoadingPerritos(false)
            })
    }

    const cargarRaza = () => {
        setLoadingRaza(true)
        setError(null)
        getListaRazas()
        .then((response) => setRazas(response))
        .catch((e) => setError(e))
        .finally(() => {
            setLoadingRaza(false)
        })
    }
    const globalState = { cargarPerritos, cargarRaza, perritos, razas, loadingPerritos, loadingRaza, error }
    return (
        <PerritosContext.Provider value={globalState}>{children}</PerritosContext.Provider>
    )
}

export default PerritosProvider
