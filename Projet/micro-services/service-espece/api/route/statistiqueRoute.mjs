"use strict"
import express from 'express'
const router = express.Router()

// Statistiques
router
    .route('/statistique/:zone')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/statistique/:zone/:date1/:date2')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

export default router
