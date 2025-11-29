import React from 'react'
import { Card } from 'primereact/card'

function HomeContainer() {

    return (
        <div className="row mt-5 justify-content-center align-items-center">

            <div className="col-12 col-md-8 col-lg-5">
                <Card
                    title="Bienvenido a Dog Lovers App"
                    subTitle="Taller N°2 Desarrollo Front-End: Consumo de API con React"
                    className="shadow text-center"
                >

                    <p className="m-0 text-start lh-base">
                        Esta aplicación está diseñada para los amantes de los perros (profe pa la otra ponga una api de gatos).
                        Utilizando la API pública de <strong>Dog CEO</strong>, se pueden descubrir
                        imágenes aleatorias de diferentes razas de perros, y explorar el listado de razas
                        con las que cuenta la API.
                    </p>

                    <div className="mt-4 p-2 rounded text-start">
                        <h5 className="mb-2 mt-0 text-primary">Desarrollado por</h5>
                        <p className="m-0"><strong>Natán Apablaza</strong></p>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default HomeContainer