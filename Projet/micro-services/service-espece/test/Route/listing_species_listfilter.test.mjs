"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import { seeder } from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose"
import assert from "node:assert"

let mongod = null
let uri
const requestWithSupertest = supertest(server)

describe("listfilter Route Tests", function () {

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

    it("CT1 GET /listing/listfilter - BD active et Microservice actif", async () => {
        const response = await requestWithSupertest.get(`/listing/listfilter`)

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, ["Lieu", "Cladistique", "Distance"])
    })

    it("CT2 GET /listing/listfilter - BD inactive", async () => {
        await mongoose.connection.close()

        const response = await requestWithSupertest.get(`/listing/listfilter`)

        assert.equal(response.status, 200) //la bd n'est pas appelée puisqu'on récupère un objet statique
        await mongoose.connect(uri)
    })

    /*it("CT3 GET /listing/listfilter - Microservice inactif", async () => {

        const response = await requestWithSupertest.get(`/listing/listfilter`)

        assert.equal(response.status, 500)
    })*/
})