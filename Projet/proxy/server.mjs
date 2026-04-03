'use strict'
import dotenv, { config } from 'dotenv'
dotenv.config()

const serverPort = process.env.PORT
const serverIp = process.env.IP
const env = (new URL(import.meta.url)).searchParams.get('ENV') || process.env.ENV || 'PROD'
console.log(`env : ${env}`)

const { default: app } = await import('./app.mjs')
const server = app.listen(serverPort, () =>
    console.log(`Proxy lancé sur le port ${serverPort}`)
)

for (let signal of ["SIGTERM", "SIGINT"])
    process.on(signal, () => {
        console.info(`${signal} signal received.`)
        server.close(async (err) => {
            console.log("Proxy fermé.")
            process.exit(err ? 1 : 0)
        })
    })

export default server
