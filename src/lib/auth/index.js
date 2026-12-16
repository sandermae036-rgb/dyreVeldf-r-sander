import "server-only"
import { getAccesToken } from "./accesToken";

export default async function auth() {
    const accesToken = await getAccesToken()

    if (!accesToken) {
        return null
    }

    const response = await fetch("http://localhost:4000/api/v1/users/me", {
        method: "GET",
        headers: {
            Authorization: "Bearer " + accesToken
        },
        cache: "no-store"
    })

    if (!response.ok) return null;

    let user = await response.json()
    console.log(user);


    return { user }
}