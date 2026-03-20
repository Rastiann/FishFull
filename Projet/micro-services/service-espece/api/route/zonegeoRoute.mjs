"use strict"
import express from 'express'
const router = express.Router()


// Zones géographiques
router
    .route('/zonegeo')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'dans zonegeo' })
    })

export default router
