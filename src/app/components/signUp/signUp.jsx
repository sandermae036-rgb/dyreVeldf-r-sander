import React from 'react'

export default function SignUp() {
    return (
        <>
            <section>
                <div className="description">
                    <h2>Tilmeld dig vores nyhedsbrev</h2>
                    <p>
                        Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke.
                    </p>
                </div>

                <form action="post">
                    <input type="text" name="name" placeholder="Navn" />

                    <input type="email" name="email" placeholder="Email" />

                    <button type="submit">
                        Tilmeld
                    </button>
                </form>
            </section>
        </>
    )
}

