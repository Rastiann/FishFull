"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, beforeEach } from "node:test"
import {seeder, testDataTab, resultDataTab} from '../../database/test_seed_espece.mjs'
import especeController from "../../api/controller/especeController.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findSpeciesById Controller Tests", function () {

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

    //Tests méthode findSpeciesById

    it("CT1 bd pas active", async () => {
        await mongoose.connection.close()
        try {
            await especeController.findSpeciesById(4)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
    })

    it("CT2 Valid Id", async () => {

        const species = new EspeceModel(resultDataTab[0])
        const res = await especeController.findSpeciesById(1)
        assert.deepEqual(res, species)

    })

    it("CT3 Unexisting Id", async () => {
        
        try {
            await especeController.findSpeciesById(0)
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT4 Illegal Id", async () => {
        
        try {
            await especeController.findSpeciesById(-1)
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT5 Invalid Format", async () => {
        
        try {
            await especeController.findSpeciesById("bonjour")
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

})
