import React, { Suspense } from 'react'
import Details from '../components/detaills/details'

export default function DetailsPage() {
    return (
        <>
            <Suspense fallback={<p>Loading...</p>}>
                <Details />
            </Suspense>
        </>
    )
}
