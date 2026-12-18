"use client"
import React, { useActionState } from 'react'
import './animalForm.scss'
import { AddAnimalAction } from '@/app/actions/addAnimalAction';

const initialState = {
    values: {
        name: "",
        description: "",
        age: undefined,
        assetId: undefined
    },

    errors: undefined
}

export default function AnimalForm() {

    const [state, formAction, isPending] = useActionState(AddAnimalAction, initialState)

    return (
        <>
            <form action={formAction}>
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
                    <input type="file" name="file" id='file' />
                    {state.errors?.file && (<p className='error'>{state.errors.file},</p>)}
                </div>

                <button type="submit" className="addAnimalForm--submit">Add Animal</button>

                <button type="button" className="cancel" commandfor="addAnimalForm" command="close">
                    Cancel
                </button>
            </form>
        </>
    )
}
