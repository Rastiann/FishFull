import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after } from "node:test"

import signalementModel from "../../api/model/signalementModel.mjs"
import signalementController from "../../api/controller/signalementController.mjs"
import {seeder} from '../../database/test_seed.mjs'

let mongod
let uri

describe("removeAllReports Controller Tests", function () {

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

    it("CT1 bd pas active", async () => {

        await mongoose.connection.close()
        try {
            await signalementController.removeAllReports()
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }
        finally {
            await mongoose.connect(uri)
        }
    })

    it("CT2 BD remplie", async () => {
        
        let deletedCount = await signalementController.removeAllReports()
        assert.equal(deletedCount, 3)


    })

    it("CT3 BD vide", async () => {
        
        mongoose.connection.collection('signalements').deleteMany({})

        let deletedCount = await signalementController.removeAllReports()
        assert.equal(deletedCount, 0)
        

    })
})