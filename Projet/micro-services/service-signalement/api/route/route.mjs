"use strict"
import express from 'express'
import signalementController from '../controller/signalementController.mjs'

const router = express.Router()

router
    .route('/')
    .get(async (req, res) => {
        console.log("passer dans la route")
        res.status(200).send(await signalementController.findAllReports())
    })

router
    .route('/type')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/:password')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })
    .delete(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/:id/:password')
    .delete(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

export default router