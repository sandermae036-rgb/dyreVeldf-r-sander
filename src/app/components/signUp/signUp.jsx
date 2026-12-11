"use client"
import React, { useActionState } from 'react'
import './signUp.scss'
import { createPost } from '@/app/actions/firstAction'


export default function SignUp() {
    const initialState = {
        name: "",
        email: "",
        allErros: null,
    }

    const [state, submitAction, isPending] = useActionState(createPost, initialState);
    // const [errorMessage, setErrorMessage] = useState([])
    // const [hasSubmit, SetHasSubmit] = useState(false)

    // useEffect(() => { }, [errorMessage, hasSubmit])



    // function formValidator(event) {
    //     event.preventDefault()
    //     SetHasSubmit(true)

    //     const formData = new FormData(event.target)
    //     const name = formData.get("name")
    //     const email = formData.get("email")

    //     // zod validator-----------------------------------------------------------------------------------------------
    //     const formSchema = zod.object({
    //         name: zod.string().trim().min(1, "atleast one characters").regex(/^[\p{L} ]+$/u, { error: "Name can only contain letters and spaces" }).max(50, "dit navn må max indeholde 50 bogstaver"),

    //         email: zod.email("invalid email adresse, rewrtie your email and try again").trim()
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

                <form action={submitAction} /*onSubmit={(event) => formValidator(event)}*/>
                    <div>
                        <label htmlFor="name" className='sr-only'>email</label>
                        <input type="text" name="name" placeholder="Navn" />
                        {state.allErros?.name && (<p className='error'>{state.allErros.name},</p>)}
                    </div>

                    <div>
                        <label htmlFor="email" className='sr-only'>email</label>
                        <input type="text" name="email" placeholder="Email" />
                        {state.allErros?.email && (<p className='error'>{state.allErros.email},</p>)}
                    </div>

                    <button type="submit">
                        Tilmeld
                    </button>
                </form>
            </section>


            {/*{(errorMessage.length !== 0) ? <div className='failures'>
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

            </div> : ""}*/}
        </>
    )
}

