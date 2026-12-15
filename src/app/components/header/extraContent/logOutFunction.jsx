"use server"
import { requireUser } from '@/lib/auth/permision';
import { cookies } from 'next/headers';

export async function LogOutFunction() {
    await requireUser()

    if (requireUser != null) {
        const cookieStore = await cookies()
        const token = cookieStore.delete("accesToken")?.value
    }
}
