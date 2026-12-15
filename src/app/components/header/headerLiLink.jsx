"use client"
import { usePathname } from 'next/navigation'
import React from 'react'

export default function HeaderLiLink({ children, link }) {

    const path = usePathname()

    return (
        <>
            <li className={path === link ? 'currentPage' : ''}>
                {children}
            </li>
        </>
    )
}
