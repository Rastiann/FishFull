'use strict'
import dotenv, { config } from 'dotenv'
dotenv.config()
import mongoose from 'mongoose'

const serverPort = process.env.PORT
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
    const uri = config.env.MONGO_URL + '/' + config.env.MONGO_DB
    await mongoose.connect(uri)
    console.log("Mongo connected: " + uri)
}

const { default: app } = await import('./app.mjs')
const server = app.listen(serverPort, () =>
    console.log(`Proxy lancé sur le port ${serverPort}`)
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