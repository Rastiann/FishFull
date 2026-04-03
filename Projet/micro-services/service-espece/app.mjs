"use strict"
import express from "express";
import swaggerUi from 'swagger-ui-express'
import swaggerJson from './swagger.json' with {type: 'json'};

//pour lire le .env
import dotenv from 'dotenv'
dotenv.config()
//api path
const APIPATH = process.env.API_PATH || '/fishfull'

const app = express()

//chargement des middleware
//Pour le CORS
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", '*');
    res.setHeader("Access-Control-Allow-Methods", 'OPTIONS, GET, POST, PUT, PATCH, DELETE');
    res.setHeader("Access-Control-Allow-Headers", 'Content-Type,Authorization');
    next();
})
//pour traiter les body en json
app.use(express.json())

//route pour swagger
app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerJson))

//chargement des routes
const { default: especeRoute } = await import('./api/route/especeRoute.mjs')
const { default: zonegeoRoute } = await import('./api/route/zonegeoRoute.mjs')
const { default: statsRoute } = await import('./api/route/statistiqueRoute.mjs')


app.use('/statistique', statsRoute)
app.use('/listing', especeRoute)
app.use('/zonegeo', zonegeoRoute)

//route pour envoyer le swagger au proxy
app.get('/doc-json', async (req, res) => {
    try {
        res.json(swaggerJson);
    } catch (err) {
        res.status(500).json({
            error: 'Erreur génération swagger',
            details: err.message
        });
    }
});

//message par defaut
app.use((error, req, res, next) => {
    console.log(error)
    const status = error.statusCode || 500
    const message = error.message
    res.status(status).json({ message: message })
})

export default app
