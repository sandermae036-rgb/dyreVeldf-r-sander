"use client"
import React, { useState } from 'react'
import AnimalShowcase from '../animals/animalShowcase'

export default function ShowMore({ animals }) {

    const [buttonState, setButtonState] = useState(false)

    function handleClick() {
        setButtonState((current) => !current)
    }

    return (
        <>
            <div className='animals__shwocase'>
                {animals.map((animal, index) => {
                    if (index + 1 <= 6) {
                        return <AnimalShowcase key={index} keyProp={index} animal={animal} hiden={" "} />
                    } else {
                        return ((buttonState === false) ? <AnimalShowcase key={index} keyProp={index} animal={animal} hiden={"hiden"} /> : <AnimalShowcase key={index} keyProp={index} animal={animal} hiden={" "} />)
                    }
                })}
            </div>

            <button onClick={handleClick}>
                {(buttonState === false) ? "Vis flere dyr" : "Vis mindre dyr"}
            </button>
        </>
    )
}
