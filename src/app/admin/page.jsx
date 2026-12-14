import auth from '@/lib/auth'
import React from 'react'
import { requirePageUser } from '@/lib/auth/permision';

export default async function AdminPage() {

    await requirePageUser()

    let user = await auth()
    console.log(user);


    return (
        <>
            <h1>admin page</h1>
        </>
    )
}
