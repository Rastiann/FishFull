import { createProxyMiddleware } from "http-proxy-middleware"
import dotenv from 'dotenv'
dotenv.config()

const APIPATH = process.env.API_PATH || '/fishfull'

export function setupProxyRoutes(app) {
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
}