"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import { seeder, testDataTab, resultDataTab } from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose"
import assert from "node:assert"

import EspeceModel from "../../api/model/especeModel.mjs"

let mongod = null
let uri
const requestWithSupertest = supertest(server)

describe("findSpeciesById Route Tests", function () {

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

    it("CT1 GET /species/4 - BD inactive", async () => {
        await mongoose.connection.close()

        const response = await requestWithSupertest.get(`/listing/id/4`)

        assert.equal(response.status, 500)
        await mongoose.connect(uri)
    })

    it("CT2 GET /species/1 - Id valide", async () => {
        const response = await requestWithSupertest.get(`/listing/id/1`)

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, new EspeceModel(testDataTab[0])) // poisson[0]
    })

    it("CT3 GET /species/40 - Id inexistant", async () => {
        const response = await requestWithSupertest.get(`/listing/id/40`)

        assert.equal(response.status, 404)
        assert.deepEqual(response.body, { message: "Not Found Error" })
    })

    it("CT4 GET /species/-1 - Id illégal", async () => {
        const response = await requestWithSupertest.get(`/listing/id/-1`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "Illegal Argument Error" })
    })

    it("CT5 GET /species/bonjour - Format invalide", async () => {
        const response = await requestWithSupertest.get(`/listing/id/bonjour`)

        assert.equal(response.status, 400)
        assert.deepEqual(response.body, { message: "Bad Format Error" })
    })
})