"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, mock, beforeEach } from "node:test"
import {seeder, testDataTab, testZoneGeoData} from '../../database/test_seed_espece.mjs'
import especesDAO from "../../api/dao/especeDAO.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"
import ZoneGeoModel from '../../api/model/zoneGeoModel.mjs'

let mongod
let uri


describe("findZoneGeo DAO Tests", function () {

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

    //Tests méthode findZoneGeo

    it("CT1 Inactive bd", async () => {
        await mongoose.connection.close()
        try {
            await especesDAO.findZoneGeo()
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
    })

    it("CT2 OK", async () => {

        const zones = []
        testZoneGeoData.map(zone => { zones.push(new ZoneGeoModel(zone)) })
        const res = await especesDAO.findZoneGeo()
        assert.deepEqual(res, zones)

    })

    
})
