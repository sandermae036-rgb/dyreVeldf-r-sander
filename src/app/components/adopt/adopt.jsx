import React, { Suspense } from 'react'
import Hero from '../hero/hero'
import SignUp from '../signUp/signUp'
import Animals from './animals/animals'
import './adopt.scss'

export default function Adopt() {
    return (
        <>
            <main>
                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={2} />
                </Suspense>

                <Suspense fallback={<p>Loading...</p>}>
                    <Animals />
                </Suspense>

                <SignUp />

                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={1} />
                </Suspense>
            </main>
        </>
    )
}
