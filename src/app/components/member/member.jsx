import React, { Suspense } from 'react'
import Hero from '../hero/hero'
import SignUp from '../signUp/signUp'
import BeAmember from './beAmember/beAmember'

export default function Member() {
    return (
        <>
            <main>
                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={1} />
                </Suspense>

                <Suspense fallback={<p>Loading...</p>}>
                    <BeAmember />
                </Suspense>

                <SignUp />

                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={2} />
                </Suspense>
            </main>
        </>
    )
}
