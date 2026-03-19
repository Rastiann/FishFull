"use strict"
console.log("démarrage...")
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
console.log("MONGO_URL :", process.env.MONGO_URL)

try {
    console.log("tentative de connexion...")
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 3000 })
    console.log("connecté !")
    process.exit(0)
} catch (e) {
    console.error('Erreur : ' + e.message)
    process.exit(1)
}