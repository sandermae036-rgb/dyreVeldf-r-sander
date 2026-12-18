"use server"

import zod from "zod"
import { getAccesToken } from "@/lib/auth/accesToken";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/permision";
import { updateTag } from "next/cache";

const updateAnimalSchema = zod.object({
    name: zod.string().min(2, "navn skal være mindst 2 karakter lang"),
    description: zod.string().min(10, "beskrivelsen skal være mindst 10 karakter lang"),
    age: zod.coerce.number().positive("dage skal være et positiv tal."),
    assetId: zod.coerce.number(),
    file: zod.file().max(2_000_000, "the file can at a maximum be 2-megabytes").mime(["image/jpeg",], "the file have to be either jpeg format").optional(),
})

export async function EditAnimalAction(prevState, formData) {

    console.log("validate here");


    await requireUser()

    const data = Object.fromEntries(formData);
    const accesToken = await getAccesToken()

    if (data.file instanceof File && data.file.size === 0) {
        delete data.file
    }

    const validated = updateAnimalSchema.safeParse(data)

    if (!validated.success) {
        return {
            values: { ...data }, errors: zod.flattenError(validated.error).fieldErrors
        }
    }

    // img -------------------------------------------------------------------------------------------------------------------------
    // const assetResponse = await fetch("http://localhost:4000/api/v1/assets", {
    //     method: "PUT",
    //     headers: {
    //         "Authorization": `Bearer ${accesToken}`
    //     },
    //     body: formData
    // })

    // const asset = await assetResponse.json()


    //  animal -----------------------------------------------------------------------------------------------------------------------
    const response = await fetch(`http://localhost:4000/api/v1/animals/${data.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accesToken}`
        },
        body: JSON.stringify({ ...validated.data, assetId: validated.data.assetId }),
    })

    updateTag("allAnimals")
    redirect("/admin")
}