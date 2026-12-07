import '../hero/hero.scss'
import fetchAnEndpoint from '@/app/components/fetch/fetch'

export default async function Hero({ heroNumber }) {
    const adopts = await fetchAnEndpoint('http://localhost:4000/api/v1/adoptsections')

    return (
        <>
            <section className={(heroNumber == 0) ? "hero" : (heroNumber == 1) ? "scndHero" : "thirdHero"}>
                <div className={(heroNumber == 0) ? "hero__content" : (heroNumber == 1) ? "scndHero__content" : "thirdHero__content"}>
                    <h1>
                        {adopts[heroNumber].title}
                    </h1>
                    <p>
                        {adopts[heroNumber].content}
                    </p>
                </div>
                <figure className='hero__imgWrapper'>
                    <img src={adopts[heroNumber].asset.url} alt={adopts[heroNumber].asset.title} />
                </figure>
            </section>

        </>
    )
}
