'use server'
import { redirect } from "next/navigation"
import zod from "zod"

// import { redirect } from "next/dist/server/api-utils";

const formSchema = zod.object({
    name: zod.string().trim().min(1, "atleast one character, ").regex(/^[\p{L} ]+$/u, { error: "Name can only contain letters and spaces" }).max(50, "dit navn må max indeholde 50 bogstaver"),

    email: zod.email("invalid email adresse, rewrtie your email and try again").trim()
})

export async function createPost(prevState, formData) {

    const name = formData.get('name')
    const email = formData.get('email')
    console.log(name, email);
    console.log("validate here");

    const result = formSchema.safeParse({ name, email })

    if (!result.success) {
        const allErros = zod.flattenError(result.error).fieldErrors

        return {
            name,
            email,
            allErros
        }

        // setErrorMessage(allErros.fieldErrors)
    } /*else {
        setErrorMessage({})
    }*/

    const response = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: 'POST',
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ name, email })
    })

    const data = await response.json()
    console.log(response, data);


    redirect("/news")

    // Mutate data
    // Revalidate cache
}