"use strict"
import mongoose from 'mongoose'

const schemaSignalement = new mongoose.Schema({
    date: { type: Date },
    mail: {
        type: String, required: true,
        match: [/^\S+@\S+\.\S+$/, 'Mail invalide']
    },
    localisation: {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true }
    },
    type: { type: String, required: true },
    description: { type: String, required: true }
})

const Signalement = mongoose.model('signalements', schemaSignalement)


const signalements = [
    {
        mail: "alice@example.com",
        localisation: { "latitude": 48.8566, "longitude": 2.3522 },
        type: "Pollution",
        description: "Eau trouble avec présence de déchets plastiques"
    },
    {
        mail: "bob@example.com",
        localisation: { "latitude": 43.2965, "longitude": 5.3698 },
        type: "Poisson mort",
        description: "Plusieurs poissons morts observés près du port"
    },
    {
        mail: "charlie@example.com",
        localisation: { "latitude": 45.7640, "longitude": 4.8357 },
        type: "Espèce invasive",
        description: "Observation d'une espèce inhabituelle"
    }
]


export async function seedSignalements() {
    await Signalement.deleteMany()
    await Signalement.insertMany(signalements)
}