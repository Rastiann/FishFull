"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import { seeder, testDataTab, resultDataTab } from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose"
import assert from "node:assert"

import OccurenceModel from "../../api/model/occurenceModel.mjs"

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

    it("CT1 POST /statistique/france/[] - BD inactive", async () => {
        await mongoose.connection.close()

        const zone = "france"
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

    it("CT3 POST /statistique/france-mediterranee/[2020] - date1 seulement", async () => {
        const zone = "france-mediterranee"
        const dates = [2020]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 200)
        assert.deepEqual(response.body, [new OccurenceModel(testDataTab[3]), new OccurenceModel(testDataTab[7])])
    })

    it("CT4 POST /statistique/france-mediterranee/[2020] - date2 seulement", async () => {
        const zone = "france-mediterranee"
        const dates = [2023]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 200)
        assert.deepEqual(response.body, [new OccurenceModel(testDataTab[2])])
    })

    it("CT5 POST /statistique/france-mediterranee/[2020,2023] - date1 et date2", async () => {
        const zone = "france-mediterranee"
        const dates = [2020, 2023]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 200)
        assert.deepEqual(response.body, [new OccurenceModel(testDataTab[3]), new OccurenceModel(testDataTab[7]), new OccurenceModel(testDataTab[2])])
    })

    it("CT6 POST /statistique/jexistepas/[] - Zone non enregistrée", async () => {
        const zone = "jexistepas"
        const dates = [2019, 2020]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 404)
        assert.deepEqual(response.body, {message: "Zone Not Registered Error"})
    })

    it("CT7 POST /statistique/67/[] - Zone bad foramt", async () => {
        const zone = 67
        const dates = [2019, 2020]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT8 POST /statistique/france-mediterraneet/[yo,null] - date1 format invalide", async () => {
        const zone = "france-mediterranee"
        const dates = ["yo", null]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT9 POST /statistique/france-mediterranee/[null,yo] - date2 format invalide", async () => {
        const zone = "france-mediterranee"
        const dates = [null, "yo"]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT10 GET /statistique/france-mediterranee/[1899,2000] - date1 hors borne inférieure", async () => {
        const zone = "france-mediterranee"
        const dates = [1899, 2000]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    })

    it("CT11 POST /statistique/france-mediterranee/[dateActuelle+1,2000] - date1 dans le futur", async () => {
        const zone = "france-mediterranee"
        const dates = [dateActuelle+1, 2000]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    })

    it("CT12 POST /statistique/france-mediterranee/[2000,1899] - date2 hors borne inférieure", async () => {
        const zone = "france-mediterranee"
        const dates = [2000, 1899]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    })

    it("CT13 POST /statistique/france-mediterranee/[2000,dateActuelle+1] - date2 dans le futur", async () => {
        const zone = "france-mediterranee"
        const dates = [2000, dateActuelle+1]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    })

    it("CT14 POST /statistique/france/[2000,2000,2000] - trop de dates", async () => {
        const zone = "france-mediterranee"
        const dates = [2000, 2000, 2000]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    })

    it("CT15 POST /statistique/france-mediterranee/[null,yo] - date2 mauvais format", async () => {
        const zone = "france-mediterranee"
        const dates = [null, "yo"]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT16 POST /statistique/usa-cote-ouest/[yo,null] - date1 mauvais format", async () => {
        const zone = "france-mediterranee"
        const dates = ["yo", null]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT17 POST /statistique/france-mediterranee/[2000,yo] - date2 mauvais format", async () => {
        const zone = "france-mediterranee"
        const dates = [2000, "yo"]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    it("CT18 POST /statistique/france-mediterranee/[yo,2000] - date1 mauvais format", async () => {
        const zone = "france-mediterranee"
        const dates = ["yo", 2000]
        const obj = {
            zone: zone,
            dates: dates
        }
        const response = await requestWithSupertest.post(`/statistique/`)
            .set('Content-type', 'application/json')
            .send(obj)
        
        assert.equal(response.status, 400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    })

    // CT19 - Microservice inactif → 500
    /*it("CT19 GET /statistique/asie-est/[] - Microservice inactif", async () => {

        const zone = "asie-est"
        const dates = []

        const response = await requestWithSupertest.get(`/statistique/${zone}/${dates}`)

        assert.equal(response.status, 500)
    })*/
})