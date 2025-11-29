import { useContext, useEffect } from 'react'
import { PerritosContext } from '../providers/context'
import { Message } from 'primereact/message'
import { ProgressSpinner } from 'primereact/progressspinner'
import PerritosCarousel from '../components/PerritosCarousel'
import RazasListBox from '../components/RazasListBox';

function PerritosContainer() {
    const { cargarPerritos, cargarRaza, razas, perritos, error, loadingRaza, loadingPerritos } = useContext(PerritosContext)
    
    useEffect(() => {
        cargarPerritos();
        cargarRaza();
    }, [])

    if (error) {
        return <Message text={error?.message} severity='error'></Message>
    }

    if (loadingRaza || loadingPerritos) {
        return <div className="flex justify-content-center"><ProgressSpinner /></div>
    }

    return (
        <div className="row mt-3">
            <div className="col-12 col-md-9">
                <PerritosCarousel perritos={perritos} />
            </div>

            <div className="col-12 col-md-3">
                <RazasListBox razas={razas}></RazasListBox>
            </div>
        </div>
    )
}

export default PerritosContainer