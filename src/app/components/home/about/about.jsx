import React from 'react'
import fetchAnEndpoint from '../../fetch/fetch'

export default async function About() {

    const aboutUs = await fetchAnEndpoint('http://localhost:4000/api/v1/abouts')
    console.log(aboutUs);


    return (
        <>
            <section className='aboutUs'>
                {aboutUs.map((info, index) => {
                    return (
                        <div key={index}>
                            <h3>{info.title}</h3>
                            <p>
                                {info.content}
                            </p>
                        </div>
                    )
                })}
            </section>
        </>
    )
}
