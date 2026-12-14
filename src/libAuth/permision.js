import { redirect } from "next/navigation";
import auth from "./index";

export async function requireUser() {
    const session = await auth()

    if (!session?.user) {
        throw new Error("unauthorized")
    }

    return session.user
}

export async function requirePageUser() {
    const session = await auth()

    if (!session?.user) {
        redirect("/adminLogin")
    }

    return session.user
}