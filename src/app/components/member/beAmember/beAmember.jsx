import React from 'react'

export default async function BeAmember() {

    const volunteers = await fetchAnEndpoint('http://localhost:4000/api/v1/volunteers')
    console.log(volunteers);

    return (
        <>
            <section className='member'>
                <h2>Bliv frivillig</h2>

                <div></div>
            </section>
        </>
    )
}
