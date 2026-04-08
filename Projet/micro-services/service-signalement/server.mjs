'use strict'



//pour lire le .env
import dotenv from 'dotenv'
dotenv.config()

//import du client mongodb
import { mongoose } from 'mongoose';


//port serveur http
const serverPort = process.env.PORT
//mongodb url
const mongoURL = process.env.MONGO_URL
//mongodb db
const mongoDB = process.env.MONGO_DB

//environnement PROD ou DEV ou TEST
const env = (new URL(import.meta.url)).searchParams.get('ENV') || process.env.ENV || 'PROD'
console.log(`env : ${env}`)

let mongoServer



if (env === 'TEST') {
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    mongoServer = await MongoMemoryServer.create()
    const uri = mongoServer.getUri()
    await mongoose.connect(uri)
    console.log("Mongo on memory " + uri)
} else {
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    try {
        mongoServer = await MongoMemoryServer.create(/*{
            instance: {
                dbPath: './database/mongodb-data',
                storageEngine: 'wiredTiger',
                persist: true,
                port: parseInt(process.env.MONGO_PORT),
                dbName: mongoDB
            }
        }*/)
        const uri = mongoServer.getUri() + mongoDB
        await mongoose.connect(uri)
        console.log("Mongo persistent: " + uri)
    } catch (err) {
        console.error('Failed to start persistent MongoMemoryServer:', err)
        process.exit(1)
    }
}

//import de l'application
const { default: app } = await import('./app.mjs')

//lancement du serveur http
const server = app.listen(serverPort, '0.0.0.0', () =>
    console.log(`Server Signalement lancé sur le port ${serverPort}`)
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

