"use strict"
import express from "express";
import swaggerUi from 'swagger-ui-express'
import fs from 'fs/promises'
import { setupProxyRoutes } from './routes.mjs'

//pour lire le .env
import dotenv from 'dotenv'

dotenv.config()

//api path
const APIPATH = process.env.API_PATH || '/fishfull'

const app = express()

//chargement des middleware
//Pour le CORS
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", '*')
    res.setHeader("Access-Control-Allow-Methods", 'OPTIONS, GET, POST, PUT, PATCH, DELETE')
    res.setHeader("Access-Control-Allow-Headers", 'Content-Type,Authorization')
    next();
})

//route pour swagger (lecture dynamique à chaque requête)
app.use(APIPATH + '/doc', swaggerUi.serve, async (req, res, next) => {
    const swaggerGlobalJson = JSON.parse(await fs.readFile('./swagger/global/swagger.json', 'utf-8'))
    return swaggerUi.setup(swaggerGlobalJson)(req, res, next)
})

app.use(APIPATH + '/json', swaggerUi.serve, async (req, res, next) => {
    const swaggerJson = JSON.parse(await fs.readFile('./swagger/proxy/swagger.json', 'utf-8'))
    return swaggerUi.setup(swaggerJson)(req, res, next)
})

// Chargement des routes proxy, je l'ai fais dans un route.mjs pour ne pas avoir à les recréer 
// pour faire le swagger dans swaggerEntry.mjs
setupProxyRoutes(app)


//message par defaut
app.use((error, req, res, next) => {
    console.log(error)
    const status = error.statusCode || 500
    const message = error.message
    res.status(status).json({ message: message })
})


export default app;
