'use server'

import zod from "zod"
import { cookies } from 'next/headers'
import { redirect } from "next/navigation"

const formSchema = zod.object({
    password: zod.string().trim().min(4, "atleast 4 letters")
})

export async function LoginAction(prevState, formData) {

    const cookieStore = await cookies()

    const username = formData.get('username')
    const password = formData.get('password')
    console.log(username, password);
    console.log("validate here");

    const result = formSchema.safeParse({ username, password })

    if (!result.success) {
        const allErros = zod.flattenError(result.error).fieldErrors

        return {
            username,
            password,
            allErros
        }
    }


    const response = await fetch("http://localhost:4000/auth/token", {
        method: 'POST',
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({
            username, password
        })
    })

    const data = await response.json()
    console.log(response, data);

    cookieStore.set("accesToken", data.token, {
        maxAge: 60 * 60,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })

    redirect("/admin")
}