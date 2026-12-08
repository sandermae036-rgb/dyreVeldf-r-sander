import React from 'react'

export default function AnimalShowcase({ animal }) {
    console.log(animal);

    return (
        <>
            <div className={"animal " + animal.name}>
                <figure>
                    <img src={animal.asset.url} alt={animal.name} />
                </figure>

                <h3>{animal.name}</h3>

                <p>{animal.description}</p>

                <p className='timeAtInternate'>{"Været på internat i 12 dage"}</p>
            </div>
        </>
    )
}
