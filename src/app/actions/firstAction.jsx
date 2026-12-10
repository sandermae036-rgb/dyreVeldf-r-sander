'use server'

// import { redirect } from "next/dist/server/api-utils";

export async function createPost(formData) {

    const name = formData.get('name')
    const email = formData.get('email')
    console.log(name, email);
    console.log("validate here");
    const response = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: 'POST',
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ name, email })
    })

    const data = await response.json()
    console.log(response, data);


    // redirect("/news")

    // Mutate data
    // Revalidate cache
}