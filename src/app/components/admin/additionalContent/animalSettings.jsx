import React from 'react'
import EditAnimal from '../functionality/editAnimal/editAnimal'

export default function AnimalSettings({ animal }) {

    return (
        <>
            <div className={'animal ' + animal.name}>
                <div className='info'>
                    <figure>
                        <img src={animal.asset.url} alt={animal.name} />
                    </figure>

                    <h3>{animal.name}</h3>
                </div>

                <div className='animal__settings'>
                    <EditAnimal animal={animal} />

                    <button className='animal__settings--delete'>Slet</button>
                </div>
            </div>
        </>
    )
}
