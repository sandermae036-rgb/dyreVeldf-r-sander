"use client";

import Link from 'next/link'
import './header.scss'
import { usePathname } from 'next/navigation';

export default function Header() {
    const path = usePathname()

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
                        <li className={path === '/' ? 'currentPage' : ''}>
                            <Link href="/" >Hjem</Link>
                        </li>

                        <li className={path === '/member' ? 'currentPage' : ''}>
                            <Link href="/member" >Bliv frivilig</Link>
                        </li>

                        <li className={path === '/adopt' ? 'currentPage' : ''}>
                            <Link href="/adopt" >Adopter et dyr</Link>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
