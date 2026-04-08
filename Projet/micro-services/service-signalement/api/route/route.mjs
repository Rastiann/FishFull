"use strict"
import express from 'express'
import signalementController from '../controller/signalementController.mjs'

const router = express.Router()

const PASSWORD = "secret-pass-sae-fish"

import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// permet de verif pr toutes les routes juste en le mettant en param
const checkPassword = (req, res, next) => {
    const password = req.params.password

    if (!req.params) {
        return res.status(400).send({ message: "illegal argument" })
    }

    if (password !== PASSWORD) { //METTRE LE BON MDP UNE FOIS MIS DANS LE CODE
        return res.status(400).send({ message: "invalid password" })
    }

    next()
}

//signalement

router
    .route('/')
    .post(async (req, res) => {
    /* #swagger.summary = 'Ajouter un signalement'
    #swagger.description = 'Ajoute un nouveau signalement à la base.'

    #swagger.requestBody = {
            required: true,
            content: {
                "application/json": {
                    schema: {
                        type: "object",
                        required: ["mail", "localisation", "type", "description"],
                        properties: {
                            mail: {
                                type: "string",
                                example: "bastian.cochard@gmail.com"
                            },
                            localisation: {
                                type: "object",
                                required: ["latitude", "longitude"],
                                properties: {
                                    latitude: {
                                        type: "number",
                                        example: 48.8566
                                    },
                                    longitude: {
                                        type: "number",
                                        example: 2.3522
                                    }
                                }
                            },
                            type: {
                                type: "string",
                                enum: [
                                    "Pollution",
                                    "Autre",
                                    "Espèce Inhabituelle",
                                    "Concentration Inhabituelle"
                                ],
                                example: "Pollution"
                            },
                            description: {
                                type: "string",
                                example: "Présence anormale de déchets plastiques"
                            }
                        }
                    }
                }
            }
        }
    */
        try {
            const { mail, localisation, type, description } = req.body
            res.status(200).send(await signalementController.addReport(mail, localisation, type, description))
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.message
            })
        }
    })


router
    .route('/type')
    .get((req, res) => {
        // #swagger.summary = 'Obtenir tous les types de signalement'
        // #swagger.description = 'Retourne la liste des types de signalement.'
        try {
            res.status(200).send(signalementController.findAllReportTypes())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.message
            })
        }
    })


// router
//     .route('/nolan')
//     .get((req, res) => {
//         res.sendFile(path.resolve(__dirname, '../../reports/NOLAN20GRILLADE.png'))
//     })

router
    .route('/:password')
    .get(checkPassword, async (req, res) => {
        // #swagger.summary = 'Obtenir tous les signalements (protégé)'
        // #swagger.description = 'Retourne tous les signalements, accès protégé par mot de passe.'
        try {
            res.status(200).send(await signalementController.findAllReports())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.message
            })
        }
    })
    .delete(checkPassword, async (req, res) => {
        // #swagger.summary = 'Supprimer tous les signalements (protégé)'
        // #swagger.description = 'Supprime tous les signalements, accès protégé par mot de passe.'
        try {
            res.status(200).send(await signalementController.removeAllReports())
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.message
            })
        }
    })

router
    .route('/:id/:password')
    .delete(checkPassword, async (req, res) => {
        // #swagger.summary = 'Supprimer un signalement par ID (protégé)'
        // #swagger.description = 'Supprime un signalement par son ID, accès protégé par mot de passe.'
        try {
            const resp = await signalementController.removeReportById(req.params.id)
            if (resp) {
                res.status(200).send(resp)
            } else {
                res.status(404).send({ message: "report not found" })
            }
        } catch (e) {
            res.status(e.statusCode || 500).send({
                message: e.message
            })
        }
    })




export default router