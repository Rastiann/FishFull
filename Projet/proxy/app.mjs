"use strict"
import express from "express";
import swaggerUi from 'swagger-ui-express'
import fs from 'fs/promises'

import { createProxyMiddleware } from "http-proxy-middleware"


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

// app.use(APIPATH + '/json', swaggerUi.serve, async (req, res, next) => {
//     const swaggerJson = JSON.parse(await fs.readFile('./swagger/proxy/swagger.json', 'utf-8'))
//     return swaggerUi.setup(swaggerJson)(req, res, next)
// })

/* #swagger.start
    #swagger.path = '/fishfull/statistique'
    #swagger.method = 'get'
    #swagger.summary = 'Proxy vers service-espece (statistique)'
*/
app.use(APIPATH + '/statistique', createProxyMiddleware({
    target: process.env.ESPECE_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/statistique/' },
    on: {
        error: (err, req, res) => {
            res.status(502).json({ message: "Service espece indisponible" })
        }
    }
}))
/* #swagger.end */

/* #swagger.start
    #swagger.path = '/fishfull/signalement'
    #swagger.method = 'get'
    #swagger.summary = 'Proxy vers service-signalement'
*/
app.use(APIPATH + '/signalement', createProxyMiddleware({
    target: process.env.SIGNALEMENT_URL,
    changeOrigin: true,
    on: {
        error: (err, req, res) => {
            res.status(502).json({ message: "Service signalement indisponible" })
        }
    }
}))
/* #swagger.end */


/* #swagger.start
    #swagger.path = '/fishfull/listing'
    #swagger.method = 'get'
    #swagger.summary = 'Proxy vers service-espece (listing)'
*/
app.use(APIPATH + '/listing', createProxyMiddleware({
    target: process.env.ESPECE_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/listing/' },
    on: {
        error: (err, req, res) => {
            res.status(502).json({ message: "Service espece indisponible" })
        }
    }
}))
/* #swagger.end */


/* #swagger.start
    #swagger.path = '/fishfull/zonegeo'
    #swagger.method = 'get'
    #swagger.summary = 'Proxy vers service-espece (zonegeo)'
*/
app.use(APIPATH + '/zonegeo', createProxyMiddleware({
    target: process.env.ESPECE_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/zonegeo/' },
    on: {
        error: (err, req, res) => {
            res.status(502).json({ message: "Service espece indisponible" })
        }
    }
}))
/* #swagger.end */


app.use((req, res) => {
    res.status(404).json({ message: "Route introuvable" })
})


app.use((error, req, res, next) => {
    console.log(error)
    const status = error.statusCode || 500
    const message = error.message
    res.status(status).json({ message: message })
})

export default app;
