"use strict"
import express from 'express'
import especeController from '../controller/especeController.mjs'
import { BadFormatException } from '../../exceptions/Exceptions.mjs'
const router = express.Router()


// Listing
router
    .route('/')
    .get(async (req, res) => {
        try {
            res.status(200).send(await especeController.findAllSpecies())
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name + e.message
            })
        }
    })

router
    .route('/id/:id')
    .get(async (req, res) => {
        try {
            const resp = await especeController.findSpeciesById(req.params.id)
            if (resp) {
                res.status(200).send(resp)
            } else {
                res.status(404).send({ message: "id not found" })
            }
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })

router
    .route('/filter/:type/')
    .post(async (req, res) => {
        try {
            /*try {
                const options = JSON.parse(req.body)
            }catch(e) {

                throw BadFormatException("")
            }*/
            const options = req.body
            res.status(200).send(await especeController.findSingleFilter(req.params.type, options))
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })

router
    .route('/listfilter')
    .get((req, res) => {
        try {
            res.status(200).send(especeController.findListFilters())
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })

export default router
