import React from 'react'
import { Carousel } from 'primereact/carousel'
import { Image } from 'primereact/image'
import { Panel } from 'primereact/panel'

function PerritosCarousel({ perritos }) {

    const responsiveOptions = [
        {
            breakpoint: '1400px',
            numVisible: 2,
            numScroll: 2
        },
        {
            breakpoint: '1199px',
            numVisible: 4,
            numScroll: 4
        },
        {
            breakpoint: '767px',
            numVisible: 2,
            numScroll: 2
        },
        {
            breakpoint: '575px',
            numVisible: 1,
            numScroll: 1
        }
    ];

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
        itemTemplate={productTemplate} 
        responsiveOptions={responsiveOptions}/>
    )
}

export default PerritosCarousel