'use strict'


//pour lire le .env


//import du client mongodb
import mongoose from 'mongoose';

//import le DAO des APIs
import { apiExterneDAO } from "./api/dao/apiExterneDAO.mjs"

//port serveur http
const serverPort = process.env.PORT
//mongodb url
const mongoURL = process.env.MONGO_URL
//mongodb db
const mongoDB = process.env.MONGO_DB

//environnement PROD ou DEV ou TEST
const env = (new URL(import.meta.url)).searchParams.get('ENV') || process.env.ENV || 'PROD'

let mongoServer

if (env === 'TEST') {
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    mongoServer = await MongoMemoryServer.create()
    const uri = mongoServer.getUri()
    await mongoose.connect(uri)
    console.log("Mongo on memory " + uri)
} else {
    // For DEV and PROD, use memory server to avoid manual start
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    mongoServer = await MongoMemoryServer.create()
    const uri = mongoServer.getUri()
    await mongoose.connect(uri)

    try {
        console.log("peuplement en cours")
        await apiExterneDAO.updateNewPoisson()
        await apiExterneDAO.updateNewZoneGeo()
    }
    catch (err) {
        console.error('🔴 Erreur dans le peuplement des BD du micro-service Espece:', err)
        await mongoose.disconnect()
        if (mongoServer) await mongoServer.stop()
    }

}

//import de l'application
const { default: app } = await import('./app.mjs')

//lancement du serveur http
const server = app.listen(serverPort, '0.0.0.0', () =>
    console.log(`🟢 micro-service Espece lancé sur le port ${serverPort}`)
)

for (let signal of ["SIGTERM", "SIGINT"])
    process.on(signal, () => {
        console.info(`${signal} signal received.`)
        server.close(async (err) => {
            console.log("Proxy fermé.")
            await mongoose.connection.close()
            console.log("MongoDB connection closed.")

            // Coupe le memoryServer
            if (mongoServer) {
                await mongoServer.stop()
                console.log("MongoMemoryServer stopped.")
            }
            process.exit(err ? 1 : 0)
        })
    })


export default server

