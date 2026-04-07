"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
const router = express.Router()

//statistique
router
    .route('/')
    .post(async (req, res) => {
        try {
            const { zone, dates } = req.body
            res.status(200).send(await especeController.findStatsByZone(zone, dates))
        } catch(e) {
            res.status(e.statusCode || 500).send({ message: e.name || e.message })
        }
    })

export default router