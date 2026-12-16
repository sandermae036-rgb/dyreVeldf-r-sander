"use client"

import React, { useState } from 'react'
import './logOutButton.scss'
import { LogOutFunction } from './logOutFunction'

export default function LogOutButton() {

    return (
        <>
            <button className='logOut' command="show-modal" commandfor="my-dialog">
                Log Ud
            </button>

            {/* pop up warning ----------------------------------------------------------------------------------------------- */}
            <dialog className="permision" id="my-dialog">
                <h2>Are you sure? </h2>
                <p>
                    you'll need to login again to enter Admin again?
                </p>

                <div className='choices'>
                    <button command="close" commandfor="my-dialog" >
                        No take me back
                    </button>

                    <button onClick={() => LogOutFunction()}>
                        yes i am sure
                    </button>
                </div>
            </dialog>

        </>
    )
}
