import Link from 'next/link'
import './header.scss'
import LogOutButtonWrapper from './extraContent/logOutButtonWrapper';
import HeaderLiLink from './headerLiLink';
import { Suspense } from 'react';

export default async function Header() {
    return (
        <>
            <header>
                <Link href="/" className='logo'>
                    <figure>
                        <img src="./content/logo.png" alt="foreningen for dyre veldfærd" />
                    </figure>

                    <h1>
                        Foreningen for Dyrevelfærd
                    </h1>

                </Link>


                <nav>
                    <ul>
                        <HeaderLiLink link={"/"}>
                            <Link href="/" >Hjem</Link>
                        </HeaderLiLink>

                        <HeaderLiLink link={"/member"}>
                            <Link href="/member" >Bliv frivilig</Link>
                        </HeaderLiLink>

                        <HeaderLiLink link={"/adopt"}>
                            <Link href="/adopt" >Adopter et dyr</Link>
                        </HeaderLiLink>

                        <Suspense fallback={<p>loading...</p>}>
                            <LogOutButtonWrapper />
                        </Suspense>
                    </ul>
                </nav>
            </header>
        </>
    )
}
