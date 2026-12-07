
export default async function fetchAnEndpoint(url) {
    const response = await fetch(url)

    return await response.json()
}
