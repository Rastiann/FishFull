"use strict"
import express from "express";
import swaggerUi from 'swagger-ui-express'
import swaggerJson from './swagger.json' with {type: 'json'};
import swaggerGlobalJson from './swagger-global.json' assert { type: 'json' }


//pour lire le .env
import dotenv from 'dotenv'
import { createProxyMiddleware } from "http-proxy-middleware";
dotenv.config()

import fs from 'fs/promises';
import path from 'path';
import axios from 'axios';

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

//route pour swagger
app.use(APIPATH + '/doc', swaggerUi.serve, swaggerUi.setup(swaggerGlobalJson))



// route pour envoyer sur les bons serveurs
/* #swagger.start
    #swagger.path = '/fishfull/statistique'
    #swagger.method = 'get'
    #swagger.summary = 'Proxy vers service-espece (statistique)'
*/
app.use(APIPATH + '/statistique', createProxyMiddleware({
    target: process.env.ESPECE_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/statistique/' },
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
}))
/* #swagger.end */


//message par defaut
app.use((error, req, res, next) => {
    console.log(error)
    const status = error.statusCode || 500
    const message = error.message
    res.status(status).json({ message: message })
})


export default app;
