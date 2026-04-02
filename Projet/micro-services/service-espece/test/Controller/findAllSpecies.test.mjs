"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, beforeEach } from "node:test"
import {seeder, testDataTab, resultDataTab} from '../../database/test_seed_espece.mjs'
import especeController from "../../api/controller/especeController.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findAllSpecies DAO Tests", function () {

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

    it("CT1 All reports bd active", async () => {

        const species = []
        resultDataTab.map(espece => { species.push(new EspeceModel(espece)) })
        const res = await especeController.findAllSpecies()
        // Sort by scientificName as DAO does
        species.sort((a, b) => a.scientificName.localeCompare(b.scientificName))
        assert.deepEqual(res, species)

    })

    it("CT2 All reports bd pas active", async () => {
        await mongoose.connection.close()
        try {
            await especeController.findAllSpecies()
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
    })

})
