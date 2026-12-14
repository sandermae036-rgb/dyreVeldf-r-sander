"use client"
import React, { useActionState } from 'react'
import './admin.scss'
import { LoginAction } from '../actions/loginAction';

export default function OnlyAdminHereHHHFM() {

    const initialState = {
        name: "",
        password: "",
        allErros: null,
    }

    const [state, submitAction, isPending] = useActionState(LoginAction, initialState);

    return (
        <>
            <section className='logind'>

                <h2>
                    Log ind på din konto
                </h2>

                <form action={submitAction} /*onSubmit={(event) => formValidator(event)}*/>
                    <div>
                        <label htmlFor="username" className='sr-only'>Username</label>
                        <input type="text" name="username" placeholder="Username" defaultValue={state.username} />
                        {state.allErros?.email && (<p className='error'>{state.allErros.email},</p>)}
                    </div>

                    <div>
                        <label htmlFor="password" className='sr-only'>Password</label>
                        <input type="password" name="password" placeholder="Password" defaultValue={state.password} />
                        {state.allErros?.password && (<p className='error'>{state.allErros.password},</p>)}
                    </div>

                    <button type="submit">
                        Log ind
                    </button>
                </form>
            </section>
        </>
    )
}
