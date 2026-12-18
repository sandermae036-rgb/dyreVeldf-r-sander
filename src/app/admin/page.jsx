import auth from '@/lib/auth'
import React from 'react'
import { requirePageUser } from '@/lib/auth/permision';
import Admin from '../components/admin/admin';

export default async function AdminPage() {

    await requirePageUser()

    let user = await auth()

    return (
        <>
            {(user != null) ?
                <Admin /> : <p>you do not have authorization</p>
            }
        </>
    )
}
