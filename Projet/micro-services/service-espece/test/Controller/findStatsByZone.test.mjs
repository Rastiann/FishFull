"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, mock } from "node:test"
import {seeder, testDataTab} from '../../database/test_seed_espece.mjs'
import especeController from "../../api/controller/especeController.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findStatsByZone Controller Tests", function () {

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

    //Tests méthode findStatsByZone

    it("CT1 Inactive bd", async () => {
        await mongoose.connection.close()
        try {
            await especeController.findStatsByZone("france", [2020, 2026])
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
    })

    it("CT2 without dates", async () => {

        const species = [new EspeceModel(testDataTab[2]), new EspeceModel(testDataTab[3], new EspeceModel(testDataTab[7]))]
        const res = await especeController.findStatsByZone("france-mediterranee", [])
        assert.deepEqual(res, species)

    })

    it("CT3 date2 null", async () => {
        
        const species = new EspeceModel(testDataTab[4])
        const res = await especeController.findStatsByZone("france-mediterranee", [2019, null])
        assert.deepEqual(res, species)

    })

    it("CT4 date1 null", async () => {
        
        const species = new EspeceModel(testDataTab[4])
        const res = await especeController.findStatsByZone("france-mediterranee", [null, 2019])
        assert.deepEqual(res, species)

    })

    it("CT5 two dates", async () => {
        
        const species = [new EspeceModel(testDataTab[2]), new EspeceModel(testDataTab[3], new EspeceModel(testDataTab[7]))]
        const res = await especeController.findStatsByZone("france-mediterranee", [2019, 2020])
        assert.deepEqual(res, species)

    })

    it("CT6 Zone not registered", async () => {
        
        try {
            await especeController.findSpeciesById("bonjour", [2019, 2020])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Zone Not Registered Error")
        }

    })

    it("CT7 bad zone format", async () => {
        
        try {
            await especeController.findSpeciesById(67, [2019, 2020])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT8 bad date1 format", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", ["jesuisinvalide", null])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT9 bad date2 format", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [null,"jesuisinvalide"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT10 bad date1 argument", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [1899,2025])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT11 bad date2 argument", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [1901, 2027])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })


    it("CT12 bad date2 argument 2", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [2025, 1899])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT13 bad date1 argument 2", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [2027, 2025])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT14 3 dates", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [2020, 2025, 2026])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT15 date1 format invalide", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", ["bonjour", null])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT16 date2 format invalide", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [null, "bonjour"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT17 date1 format invalide et date2 valide", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", ["test", 2025])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT18 date2 format invalide et date1 valide", async () => {
        
        try {
            await especeController.findSpeciesById("france-mediterranee", [2025, "test"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

})
