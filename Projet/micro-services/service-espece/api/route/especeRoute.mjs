"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
import { BadFormatException } from '../../exceptions/Exceptions.mjs'
import { CONNREFUSED } from 'node:dns'
const router = express.Router()


// Listing
router
    .route('/')
    .get(async (req, res) => {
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
        try {
            res.status(200).send(especeController.findListFilters())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.name || e.message
            })
        }
    })

export default router
