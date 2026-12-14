'use server'
import { redirect } from "next/dist/server/api-utils"
// import { redirect } from "next/navigation"
import zod from "zod"

const formSchema = zod.object({
    password: zod.string().trim().min(4, "atleast 4 letters")
})

export async function LoginAction(prevState, formData) {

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

    // redirect()

    return { username, password, allErros: null }


    // redirect("/admin")
}