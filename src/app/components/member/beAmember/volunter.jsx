import React from 'react'

export default function Volunter({ position }) {

    console.log(position);

    return (
        <>
            <div className={"position " + position.title}>
                <figure>
                    <img src={position.asset.url} alt={position.asset.title} />
                </figure>

                <h3>{position.title}</h3>

                <p>{position.content}</p>

                {(position.extra != "") ? <div className='ekstra'>
                    {position.extra}
                </div> : ""}
            </div>
        </>
    )
}
