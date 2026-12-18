"use server"
import auth from '@/lib/auth'
import AnimalForm from '../../animalFormAdmin/animalForm'
import './addAnimal.scss'

export default async function AddAnimal() {


    return (
        <>
            <button className='addAnimal' commandfor="addAnimalForm" command="show-modal">
                Tilføj dyr
            </button>

            <dialog id="addAnimalForm">

                <h2>
                    Add an animal
                </h2>

                <AnimalForm />

            </dialog>
        </>
    )
}
