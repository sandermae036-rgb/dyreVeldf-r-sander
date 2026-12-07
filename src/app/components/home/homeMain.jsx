import Hero from "../hero/hero";
import SignUp from "../signUp/signUp";
import About from "./about/about";

export default async function HomeMain(adopt) {



    return (
        <>
            <main>
                <Hero heroNumber={0} />

                <About />

                <SignUp />

                <Hero heroNumber={1} />
            </main>
        </>
    )
}
