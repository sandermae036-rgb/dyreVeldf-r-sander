import Hero from "../hero/hero";
import About from "./about/about";

export default async function HomeMain(adopt) {



    return (
        <>
            <main>
                <Hero heroNumber={0} />

                <About />
            </main>
        </>
    )
}
