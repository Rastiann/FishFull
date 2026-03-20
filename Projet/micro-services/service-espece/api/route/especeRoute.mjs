"use strict"
import express from 'express'
const router = express.Router()


// Listing
router
    .route('/listing')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'dans listing' })
    })

router
    .route('/listing/id/:id')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/listing/filter/:type')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/listing/filter/:type/:options')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

router
    .route('/listing/listfilter')
    .get(async (req, res) => {
        // TODO
        res.status(200).send({ message: 'todo' })
    })

export default router
