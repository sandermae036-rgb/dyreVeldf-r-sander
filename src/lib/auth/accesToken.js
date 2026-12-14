import 'server-only'
import { cookies } from 'next/headers'
// import { Logger } from 'sass-embedded'

export async function getAccesToken() {
    const cookieStore = await cookies()
    const token = cookieStore.get("accesToken")?.value

    return token
}