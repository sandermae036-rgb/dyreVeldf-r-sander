"use client"
import { EditAnimalAction } from '@/app/actions/editAnimalAction'
import React, { useActionState } from 'react'
import './editAnimal.scss'

export default function EditAnimal({ animal }) {

    const initialState = {
        values: {
            id: animal.id,
            name: animal.name,
            description: animal.description,
            age: animal.age,
            assetId: animal.assetId
        },

        errors: undefined
    }

    const [state, redigerFormAction, isPending] = useActionState(EditAnimalAction, initialState)

    return (
        <>
            <button className='editAnimal' commandfor={"editAnimalForm" + animal.id} command="show-modal">
                Rediger
            </button>

            <dialog id={"editAnimalForm" + animal.id}>

                <h2>
                    Rediger dyr nummer: {animal.id} / {animal.name}
                </h2>

                <form action={redigerFormAction} className='redigerForm'>
                    <div className="addAnimalForm--name">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" placeholder="Name" defaultValue={state.values.name} />
                        {state.errors?.name && (<p className='error'>{state.errors.name},</p>)}
                    </div>

                    <div className="addAnimalForm--description">
                        <label htmlFor="description">description</label>
                        <textarea name="description" id="" placeholder='write a description of the animal' defaultValue={state.values.description}></textarea>
                        {state.errors?.description && (<p className='error'>{state.errors.description},</p>)}
                    </div>

                    <div className="addAnimalForm--age">
                        <label htmlFor="age">Age</label>
                        <input type="number" name="age" placeholder="Age" defaultValue={state.values.age ?? ""} />
                        {state.errors?.age && (<p className='error'>{state.errors.age},</p>)}
                    </div>

                    <div className="addAnimalForm--img">
                        <p>
                            Inset Img
                        </p>
                        <label htmlFor="file">img</label>
                        <input type="file" name="file" id='file' defaultValue={state.values.assetId} />
                        {state.errors?.file && (<p className='error'>{state.errors.file},</p>)}
                    </div>




                    <input type="hidden" name="assetId" id='assetId' defaultValue={state.values.id} />

                    <input type="hidden" name='id' id='id' defaultValue={state.values.id} />




                    <button type="submit" className="addAnimalForm--submit">Add Animal: this will permanently cange this animal and cannot be un-done</button>

                    <button type="button" className="cancel" commandfor={"editAnimalForm" + animal.id} command="close">
                        Cancel: changes will not be saved
                    </button>
                </form>

                {/* <button commandfor={"editAnimalForm" + animal.id} command="close">Luk rediger af {animal.name}</button> */}

            </dialog>
        </>
    )
}
