"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
const router = express.Router()

// Statistiques
router
    .route('/:zone/:dates')
    .get(async (req, res) => {
        try {
            res.status(200).send(await especeController.findStatByZone(req.params.zone, req.params.dates))
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })

export default router
