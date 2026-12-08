import React, { Suspense } from 'react'
import Hero from '../hero/hero'
import SignUp from '../signUp/signUp'

export default function Member() {
    return (
        <>
            <main>
                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={1} />
                </Suspense>

                <SignUp />

                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={2} />
                </Suspense>
            </main>
        </>
    )
}
