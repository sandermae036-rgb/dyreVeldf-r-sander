import { Suspense } from "react";
import Hero from "../hero/hero";
import SignUp from "../signUp/signUp";
import About from "./about/about";

export default async function HomeMain(adopt) {



    return (
        <>
            <main>
                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={0} />
                </Suspense>

                <About />

                <SignUp />

                <Suspense fallback={<p>Loading...</p>}>
                    <Hero heroNumber={1} />
                </Suspense>
            </main>
        </>
    )
}
