"use strict"
import express from 'express'
import signalementController from '../controller/signalementController.mjs'

const router = express.Router()

// permet de verif pr toutes les routes juste en le mettant en param
const checkPassword = (req, res, next) => {
    const password = req.params.password

    // if (password == null) {
    //     return res.status(400).send({ message: "Illegal Argument" })
    // }

    if (password !== "sdf") { //METTRE LE BON MDP UNE FOIS MIS DANS LE CODE
        return res.status(400).send({ message: "Invalid password" })
    }

    next()
}

router
    .route('/type')
    .get(async (req, res) => {
        try {
            res.status(200).send(await signalementController.findAllReportTypes())
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })

router
    .route('/:password')
    .get(checkPassword, async (req, res) => {
        try {
            res.status(200).send(await signalementController.findAllReports())
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })
    .delete(checkPassword, async (req, res) => {
        try {
            res.status(200).send(await signalementController.removeAllReports())
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.name
            })
        }
    })
    .post(checkPassword, async (req, res) => {
        try {
            const { mail, localisation, type, description } = req.body
            res.status(200).send(await signalementController.addReport(mail, localisation, type, description))
        } catch (e) {
            res.status(e.statusCode).send({
                message: e.message
            })
        }
    })

router
    .route('/:id/:password')
    .delete(checkPassword, async (req, res) => {
        try {
            const resp = await signalementController.removeReportById(req.params.id)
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

export default router