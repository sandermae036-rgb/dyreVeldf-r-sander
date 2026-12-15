import React from 'react'
import './admin.scss'
import fetchAnEndpoint from '../fetch/fetch'
import AnimalSettings from './additionalContent/animalSettings'

export default async function Admin() {

    const animals = await fetchAnEndpoint("http://localhost:4000/api/v1/animals")

    return (
        <>
            <section className='animalSettings'>

                <div className='animalSettings__headline'>

                    <h2>Admin</h2>

                    <button>
                        Tilføj dyr
                    </button>
                </div>

                <div className='animalSettings__animals'>
                    {
                        animals.map((animal, index) => {
                            return <AnimalSettings key={index} animal={animal} />
                        })
                    }
                </div>
            </section>
        </>
    )
}
