import React from 'react'
import fetchAnEndpoint from '../../fetch/fetch'
import AnimalShowcase from './animalShowcase';

export default async function Animals() {

    const animals = await fetchAnEndpoint("http://localhost:4000/api/v1/animals")
    console.log(animals);


    return (
        <>
            <section className='animals'>
                <div className='animals--headline'>
                    <h2>
                        Dyr hos os
                    </h2>

                    <p>
                        i øjeblikket {animals.at(-1).id} dyr
                    </p>
                </div>

                <div className='animals__shwocase'>
                    {animals.map((animal, index) => {
                        return <AnimalShowcase ley={index} animal={animal} />
                    })}
                </div>
            </section>
        </>
    )
}
