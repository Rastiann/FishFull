"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
const router = express.Router()

// #swagger.path = '/statistique'

router
    .route('/')
    .post(async (req, res) => {
    /*
        #swagger.summary = 'Obtenir des statistiques par zone'
        #swagger.description = 'Retourne des statistiques sur les espèces pour une zone et des dates données.'

            #swagger.requestBody = {
            description: "zones: une zone géographique valide | dates: tableau (1 ou 2 années au format AAAA)",
            required: true,
            content: {
                "application/json": {
                    example: {
                        zones: "Norwegian Sea",
                        dates: [2000, 2010]
                    }
                }
            }
        }
    */
        try {
            const { zone, dates } = req.body
            res.status(200).send(await especeController.findStatsByZone(zone, dates))
        } catch(e) {
            res.status(e.statusCode || 500).send({ message: e.name || e.message })
        }
    })

export default router