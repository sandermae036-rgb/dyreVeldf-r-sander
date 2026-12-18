import './admin.scss'
import fetchAnEndpoint from '../fetch/fetch'
import AnimalSettings from './additionalContent/animalSettings'
import AddAnimal from './functionality/addAnimal/addAnimal'

export async function getAllAnimals() {
    return await fetchAnEndpoint("http://localhost:4000/api/v1/animals")
}


export default async function Admin() {

    const animals = await getAllAnimals()

    return (
        <>
            <section className='animalSettings'>

                <div className='animalSettings__headline'>

                    <h2>Admin</h2>

                    <AddAnimal />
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
