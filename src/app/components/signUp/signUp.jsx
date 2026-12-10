"use client"
import React, { useEffect, useState } from 'react'
import zod from "zod"
import './signUp.scss'
import { createPost } from '@/app/actions/firstAction'


export default function SignUp() {
    const [errorMessage, setErrorMessage] = useState([])
    const [hasSubmit, SetHasSubmit] = useState(false)

    useEffect(() => {

    }, [errorMessage, hasSubmit])

    // function formValidator(event) {
    //     event.preventDefault()
    //     SetHasSubmit(true)

    //     const formData = new FormData(event.target)
    //     const name = formData.get("name")
    //     const email = formData.get("email")

    //     // zod validator-----------------------------------------------------------------------------------------------
    //     const formSchema = zod.object({
    //         name: zod.string().trim().min(2, "atleast two characters, and must not contain numbers").regex(/^[\p{L} ]+$/u, { error: "Name can only contain letters and spaces" }),
    //         email: zod.string().trim().pipe(zod.email({ error: "'@' and '.com / .dk'" }).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { error: "valid email adresse rewrite your email again if the error continues use another email" }))
    //     })

    //     const validateData = formSchema.safeParse({ name, email })

    //     if (!validateData.success) {
    //         const allErros = zod.flattenError(validateData.error)

    //         if (allErros.fieldErrors.name != null) {
    //             event.target.name.value = ""
    //         }

    //         if (allErros.fieldErrors.email != null) {
    //             event.target.email.value = ""
    //         }

    //         setErrorMessage(allErros.fieldErrors)
    //     } else {
    //         setErrorMessage({})
    //     }
    // }


    return (
        <>
            <section className='signUp'>
                <div className="description">
                    <h2>Tilmeld dig vores nyhedsbrev</h2>
                    <p>
                        Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke.
                    </p>
                </div>

                <form action={createPost} /*onSubmit={(event) => formValidator(event)}*/>
                    <label htmlFor="name" className='sr-only'>email</label>
                    <input type="text" name="name" placeholder="Navn" />

                    <label htmlFor="email" className='sr-only'>email</label>
                    <input type="text" name="email" placeholder="Email" />

                    <button type="submit">
                        Tilmeld
                    </button>

                </form>
            </section>


            {(errorMessage.length !== 0) ? <div className='failures'>
                {hasSubmit && errorMessage.name &&
                    <ul className="failMessage">
                        {errorMessage.name.map((elm, index) => <li key={index}><p>your name must contain: {elm}</p></li>)}
                    </ul>
                }

                {hasSubmit && errorMessage.email &&
                    <ul className="failMessage">
                        {errorMessage.email.map((elm, index) => <li key={index}><p>your Email must contain: {elm}</p></li>)}
                    </ul>
                }

            </div> : ""}
        </>
    )
}

