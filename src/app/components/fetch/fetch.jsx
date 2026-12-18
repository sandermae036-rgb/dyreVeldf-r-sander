import { cacheLife, cacheTag } from "next/cache"

export default async function fetchAnEndpoint(url) {
    "use cache"
    cacheLife("max")
    cacheTag("allAnimals")

    const response = await fetch(url)

    return await response.json()
}
