"use strict"
import express from 'express'
import signalementController from '../controller/signalementController.mjs'

const router = express.Router()

router
    .route('/signalement')
    .post(async (req, res) => {
        // TODO
    })

router
    .route('/signalement/type')
    .get(async (req, res) => {
        // TODO
    })

router
    .route('/signalement/:password')
    .get(async (req, res) => {
        // TODO
    })
    .delete(async (req, res) => {
        // TODO
    })

router
    .route('/signalement/:id/:password')
    .delete(async (req, res) => {
        // TODO
    })

export default router