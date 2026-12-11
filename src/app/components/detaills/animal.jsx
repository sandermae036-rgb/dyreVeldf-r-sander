"use client"
import { useSearchParams } from 'next/navigation';
import React from 'react'

export default function Animal({ animals }) {

    const id = useSearchParams().get("id");
    console.log(id);


    console.log(animals[0].age);


    return (
        <>
            {
                animals.map((animal) => {
                    return (id == animal.id) ? <div className={"animal " + animal.name} key={animal.id}>
                        <figure>
                            <img src={animal.asset.url} alt={animal.name} />
                        </figure>

                        <div>
                            <h2>
                                {animal.name}
                            </h2>

                            <p>
                                {/* cats typically lives from 12 to 17 years */}
                                Age: {(animal.age >= 17) ? animal.age + " months" : animal.age + " years"}
                            </p>
                        </div>

                        <p>
                            {animal.description}
                        </p>
                    </div> : ""
                })
            }
        </>
    )
}
