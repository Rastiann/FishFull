"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
const router = express.Router()

// #swagger.path = '/zonegeo'

// Zones géographiques
router
    .route('/')
    .get(async (req, res) => {
        // #swagger.summary = 'Obtenir les zones géographiques'
        // #swagger.description = 'Retourne la liste des zones géographiques connues.'
        try {
            res.status(200).send(await especeController.findZoneGeo())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

export default router
