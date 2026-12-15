"use client"

import React, { useState } from 'react'
import './logOutButton.scss'
import { LogOutFunction } from './logOutFunction'

export default function LogOutButton() {

    const [youSureVisibility, setYouSureVisibility] = useState(false)
    const [permision, setPermision] = useState(false)
    console.log(permision);

    return (
        <>
            <button className='logOut' onClick={() => setYouSureVisibility(true)}>
                Log Ud
            </button>

            <div className={`permision ${youSureVisibility ? "" : "hidden"}`}>
                <h2>Are you sure? </h2>
                <p>
                    you'll need to login again to enter Admin again?
                </p>

                <div className='coices'>
                    <button onClick={() => setYouSureVisibility(false)}>
                        No take me back
                    </button>

                    <button onClick={() => { setPermision(true), LogOutFunction(), setYouSureVisibility(false) }}>
                        yes i am sure
                    </button>
                </div>
            </div>

        </>
    )
}
