import mongoose from 'mongoose'

const seeder = async () => {

    const collection = mongoose.connection.collection('signalements')

    await collection.deleteMany({})

    await collection.insertMany([
        {
            date: new Date("2026-01-01T00:00:00.000Z"),
            mail: "alice@example.com",
            localisation: { latitude: 48.8566, longitude: 2.3522 },
            type: "Pollution",
            description: "Eau trouble avec présence de déchets plastiques"
        },
        {
            date: new Date("2026-01-1T00:00:00.000Z"),
            mail: "bob@example.com",
            localisation: { latitude: 43.2965, longitude: 5.3698 },
            type: "Poisson mort",
            description: "Plusieurs poissons morts observés près du port"
        },
        {
            date: new Date("2026-01-01T00:00:00.000Z"),
            mail: "charlie@example.com",
            localisation: { latitude: 45.7640, longitude: 4.8357 },
            type: "Espèce invasive",
            description: "Observation d'une espèce inhabituelle"
        }
    ])

    console.log('3 signalements insérés')

}



export default seeder
