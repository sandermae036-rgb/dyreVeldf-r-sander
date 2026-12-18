"use server"
import auth from '@/lib/auth'

export default async function permision(formDialog) {

    const permision = await auth()

    if (permision != null) {
        formDialog.show()
    }
}
