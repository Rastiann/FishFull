"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
import { CONNREFUSED } from 'node:dns'
const router = express.Router()

// #swagger.path = '/espece'

// Listing
router
    .route('/')
    .get(async (req, res) => {
        // #swagger.summary = 'Obtenir toutes les espèces'
        // #swagger.description = 'Retourne la liste de toutes les espèces.'
        try {
            res.status(200).send(await especeController.findAllSpecies())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

router
    .route('/id/:id')
    .get(async (req, res) => {
        // #swagger.summary = 'Obtenir une espèce par ID'
        // #swagger.description = 'Retourne une espèce selon son identifiant.'
        try {
            const resp = await especeController.findSpeciesById(req.params.id)
            res.status(200).send(resp)
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

router
    .route('/filter/:type/')
    .post(async (req, res) => {
        /*  #swagger.summary = 'Filtrer les espèces par type'
            #swagger.description = 'Retourne les espèces filtrées selon un type et des options.'
        
            #swagger.parameters['type'] = {
                in: 'path',
                required: true,
                type: 'string',
                enum: ['Lieu', 'Cladistique', 'Distance'],
                description: 'Le type de filtrage parmi [Lieu, Cladistique, Distance]'
            }
        
            #swagger.requestBody = {
                description: "Lieu: array de strings | Cladistique: array de {niveau, nom} | Distance: [lat, lon, km]",
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                options: {
                                    type: "array"
                                }
                            }
                        },
                        examples: {
                            Lieu: {
                                summary: "Filtrage par lieu",
                                value: { "options": ["Norwegian Sea", "North Pacific Ocean"] }
                            },
                            Cladistique: {
                                summary: "Filtrage par cladistique",
                                value: { "options": [{ "niveau": "phylum", "nom": "Annelida" }] }
                            },
                            Distance: {
                                summary: "Filtrage par distance",
                                value: { "options": [48.8566, 2.3522, 500] }
                            }
                        }
                    }
                }
            }
        */

        try {
            const { options } = req.body
            res.status(200).send(await especeController.findSingleFilter(req.params.type, options))
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

router
    .route('/listfilter')
    .get((req, res) => {
        // #swagger.summary = 'Obtenir la liste des filtres disponibles'
        // #swagger.description = 'Retourne la liste des filtres utilisables pour les espèces.'
        try {
            res.status(200).send(especeController.findListFilters())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

export default router
