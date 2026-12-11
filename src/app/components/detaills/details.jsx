import React from 'react'
import './details.scss'
import fetchAnEndpoint from '../fetch/fetch'
import Animal from './animal';

export default async function Details() {

    const animals = await fetchAnEndpoint("http://localhost:4000/api/v1/animals")

    return (
        <>
            <Animal animals={animals} />
        </>
    )
}
