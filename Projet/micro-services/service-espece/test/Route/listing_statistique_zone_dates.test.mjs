"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import { seeder, testDataTab } from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose"
import assert from "node:assert"

import EspeceModel from "../../api/model/especeModel.mjs"

let mongod = null
let uri
const requestWithSupertest = supertest(server)

const dateActuelle = new Date().getFullYear()

describe("statistique Route Tests", function () {

    before(async () => {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close()
        }
        const { MongoMemoryServer } = await import('mongodb-memory-server')
        mongod = await MongoMemoryServer.create({
            binary: {
                version: "6.0.5"
            }
        })
        uri = mongod.getUri()
        await mongoose.connect(uri)
    })

    beforeEach(async () => {
        await seeder()
    })

    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    })

    it("CT1 POST /statistique/asie-est/[] - BD inactive", async () => {
        await mongoose.connection.close()

        const zone = "asie-est"
        const dates = []

        const obj = {
            zone: zone,
            dates: dates
        }

        const response = await requestWithSupertest.post(`/statistique`)
            .set('Content-type', 'application/json')
            .send(obj)

        assert.equal(response.status, 500)
        await mongoose.connect(uri)
    })

    it("CT2 POST /statistique/france-mediterranee/[] - Zone valide sans dates", async () => {
        const zone = "france-mediterranee"
        const dates = []
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 200)
        assert.deepEqual(response.body, [])
    })

    it("CT3 GET /statistique/usa-cote-ouest/[2021,null] - date1 seulement", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2021, null]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, new EspeceModel(testDataTab[6]))
    })

    it("CT4 GET /statistique/usa-cote-ouest/[null,2021] - date2 seulement", async () => {
        const zone = "usa-cote-ouest"
        const dates = [null, 2021]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, new EspeceModel(testDataTab[6]))
    })

    it("CT5 GET /statistique/usa-cote-ouest/[2021,2025] - date1 et date2", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2021, 2025]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, new EspeceModel(testDataTab[6]))
    })

    it("CT6 GET /statistique/jexistepas/[] - Zone non enregistrée", async () => {
        const zone = "jexistepas"
        const dates = []

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "unregistered zone" })
    })

    it("CT7 GET /statistique/null/[] - Zone null", async () => {
        const zone = null
        const dates = []

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "bad parameters" })
    })

    it("CT8 GET /statistique/usa-cote-ouest/[yo,null] - date1 format invalide", async () => {
        const zone = "usa-cote-ouest"
        const dates = ["yo", null]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT9 GET /statistique/usa-cote-ouest/[null,yo] - date2 format invalide", async () => {
        const zone = "usa-cote-ouest"
        const dates = [null, "yo"]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT10 GET /statistique/usa-cote-ouest/[1899,2000] - date1 hors borne inférieure", async () => {
        const zone = "usa-cote-ouest"
        const dates = [1899, 2000]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT11 GET /statistique/usa-cote-ouest/[dateActuelle+1,2000] - date1 dans le futur", async () => {
        const zone = "usa-cote-ouest"
        const dates = [dateActuelle + 1, 2000]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT12 GET /statistique/usa-cote-ouest/[2000,1899] - date2 hors borne inférieure", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2000, 1899]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT13 GET /statistique/usa-cote-ouest/[2000,dateActuelle+1] - date2 dans le futur", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2000, dateActuelle + 1]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT14 GET /statistique/usa-cote-ouest/[2000,2000,2000] - trop de dates", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2000, 2000, 2000]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "illegal argument" })
    })

    it("CT15 GET /statistique/usa-cote-ouest/[null,yo] - date2 mauvais format", async () => {
        const zone = "usa-cote-ouest"
        const dates = [null, "yo"]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "bad parameters" })
    })

    it("CT16 GET /statistique/usa-cote-ouest/[yo,null] - date1 mauvais format", async () => {
        const zone = "usa-cote-ouest"
        const dates = ["yo", null]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "bad parameters" })
    })

    it("CT17 GET /statistique/usa-cote-ouest/[2000,yo] - date2 mauvais format", async () => {
        const zone = "usa-cote-ouest"
        const dates = [2000, "yo"]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "bad parameters" })
    })

    it("CT18 GET /statistique/usa-cote-ouest/[yo,2000] - date1 mauvais format", async () => {
        const zone = "usa-cote-ouest"
        const dates = ["yo", 2000]

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "bad parameters" })
    })

    // CT19 - Microservice inactif → 500
    /*it("CT19 GET /statistique/asie-est/[] - Microservice inactif", async () => {

        const zone = "asie-est"
        const dates = []

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 500)
    })*/
})