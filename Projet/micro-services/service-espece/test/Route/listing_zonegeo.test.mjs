"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import { seeder, testDataTab, testZoneGeoData } from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose"
import assert from "node:assert"

import ZoneGeoModel from "../../api/model/zoneGeoModel.mjs"

let mongod = null
let uri
const requestWithSupertest = supertest(server)

describe("zonegeo Route Tests", function () {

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

    it("CT1 GET /zonegeo - BD active et Microservice actif", async () => {
        const response = await requestWithSupertest.get(`/zonegeo`)

        const zones = []
        testZoneGeoData.map(zone => { zones.push(new ZoneGeoModel(zone))})

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, zones)
    })

    it("CT2 GET /zonegeo - BD inactive", async () => {
        await mongoose.connection.close()

        const response = await requestWithSupertest.get(`/zonegeo`)

        assert.equal(response.status, 500)
        await mongoose.connect(uri)
    })

    /*it("CT3 GET /zonegeo - Microservice inactif", async () => {

        const response = await requestWithSupertest.get(`/zonegeo`)

        assert.equal(response.status, 500)
    })*/
})