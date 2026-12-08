import fetchAnEndpoint from '../../fetch/fetch'
import ShowMore from '../showMore/showMore';

export default async function Animals() {

    const animals = await fetchAnEndpoint("http://localhost:4000/api/v1/animals")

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

                <ShowMore animals={animals} />
            </section>
        </>
    )
}
