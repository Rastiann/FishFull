import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after } from "node:test"

import signalementController from "../../api/controller/signalementController.mjs"
import {seeder, testDataTab} from '../../database/test_seed.mjs'
import SignalementModel from '../../api/model/signalementModel.mjs';

let mongod
let uri

describe("findAllRepors Controller Tests", function () {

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

    it("CT1 All reports with an active bd", async () => {
        
        const reports = []
        testDataTab.map(sign => {reports.push(new SignalementModel(sign))})

        const res = await signalementController.findAllReports()
        assert.deepEqual(res, reports)
        
    })

    it("CT2 bd pas active", async () => {

        await mongoose.connection.close()
        try {
            await signalementController.findAllReports()
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }
        finally {
            await mongoose.connect(uri)
        }
    })
})