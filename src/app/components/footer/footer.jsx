import './footer.scss'

export default function Footer() {
    return (
        <>
            <footer>
                <section className='upperSection'>
                    <div className="contact">
                        <h2>KONTAKT</h2>

                        <p>Torvesøvej 22, 1.</p>

                        <p>1131 København k</p>

                        <p>CVR: 22446187</p>

                        <p>Husk at du kan få fradrag for donationer på op til 16.600 kr.</p>
                    </div>

                    <div className="partner">
                        <h2>PARTNERE</h2>

                        <p>Anima</p>

                        <p>World Animal Protection</p>

                        <p>Fødevarstyrelsen</p>

                        <p>Faktalink</p>
                    </div>
                </section>
                <section className='underSection'>
                    <p>© 2024 - Foreningen for Dyrevelfærd</p>
                </section>
            </footer>
        </>
    )
}
