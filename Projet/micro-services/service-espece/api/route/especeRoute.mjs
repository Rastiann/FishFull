"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
import { BadFormatException } from '../../exceptions/Exceptions.mjs'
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
        // #swagger.summary = 'Filtrer les espèces par type'
        // #swagger.description = 'Retourne les espèces filtrées selon un type et des options.'
        try {
            const {options} = req.body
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
