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

describe("listing Route Tests", function () {

    before(async () => {
    
            if (mongoose.connection.readyState !== 0) {
                await mongoose.connection.close()
            }
            const { MongoMemoryServer } = await import('mongodb-memory-server')
            mongod = await MongoMemoryServer.create({
                binary: {
                    version: "6.0.5"
                }
            });
            uri = mongod.getUri()
            await mongoose.connect(uri)
        })

    beforeEach(async () => {
        // Vide la bd et la reremplie avec des données de tests
        await seeder()
    })
    
    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    })

    it("CT1 GET /listing - BD active et Microservice actif", async () => {
        const response = await requestWithSupertest.get(`/listing`)

        const species = []
        testDataTab.map(espece => { species.push(new EspeceModel(espece)) })
        species.sort((a, b) => a.scientificName.localeCompare(b.scientificName))
        assert.equal(response.status, 200)
        assert.deepEqual(response.body, species)
    })

    it("CT2 GET /listing - BD inactive", async () => {
        await mongoose.connection.close()

        const response = await requestWithSupertest.get(`/listing`)

        assert.equal(response.status, 500)
        await mongoose.connect(uri)
    })

    /*it("CT3 GET /listing - Microservice inactif", async () => {

        const response = await requestWithSupertest.get(`/listing`)

        assert.equal(response.status, 500)
    })*/
})