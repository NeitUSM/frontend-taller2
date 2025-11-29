import React from 'react'
import { Carousel } from 'primereact/carousel'
import { Image } from 'primereact/image'
import { Panel } from 'primereact/panel'

function PerritosCarousel({ perritos, razas }) {

    const productTemplate = (perrito) => {
        const raza = "Raza: " + perrito.raza
        return (
            <Panel header={raza} className="mx-3 text-center">
                <div className="flex justify-content-center">
                    <Image
                        src={perrito.image}
                        alt={perrito.raza}
                        width='250'
                        height='250'
                        imageStyle={{ objectFit: 'cover' }}
                        className="shadow-2 border-round"
                        preview
                    />
                </div>
            </Panel>
        );
    };

    return (
        <Carousel value={perritos} 
        numVisible={4} numScroll={4} 
        itemTemplate={productTemplate} />
    )
}

export default PerritosCarousel