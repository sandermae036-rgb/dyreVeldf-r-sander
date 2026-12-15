import './logOutButton.scss'
import auth from '@/lib/auth'
import LogOutButton from './logOutButton'

export default async function LogOutButtonWrapper() {

    const acces = await auth()

    return (
        <>
            {(acces != null) ? <li>
                <LogOutButton />
            </li> : ""}

        </>
    )
}
