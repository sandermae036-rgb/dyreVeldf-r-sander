import React from 'react'
import fetchAnEndpoint from '../../fetch/fetch';
import Volunter from './volunter';
import './volunteers.scss'

export default async function BeAmember() {

    const volunteers = await fetchAnEndpoint('http://localhost:4000/api/v1/volunteers')
    console.log(volunteers);

    return (
        <>
            <section className='member'>
                <h2>Bliv frivillig</h2>

                <div className='positions'>
                    {volunteers.map((position, index) => {
                        return <Volunter key={index} position={position} />
                    })}
                </div>
            </section>
        </>
    )
}
