import { useContext, useEffect } from 'react'
import { PerritosContext } from '../providers/context'
import { Message } from 'primereact/message'
import { ProgressSpinner } from 'primereact/progressspinner'
import {Button} from 'primereact/button'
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
        return <ProgressSpinner />
    }

    return (
        <>
            <div className="row mt-3">
            <div className="col-12 col-md-9">
                <PerritosCarousel className='mb-5' perritos={perritos} />
                <Button className='mx-3 mt-3' label='Recargar' severity='info' onClick={()=>cargarPerritos()}  ></Button>
            </div>

            <div className="col-12 col-md-3">
                <RazasListBox razas={razas}></RazasListBox>
            </div>
        </div>
        </>
        
    )
}

export default PerritosContainer