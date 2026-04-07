import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after } from "node:test"

import signalementController from "../../api/controller/signalementController.mjs"
import signalementDAO from "../../api/dao/signalementDAO.mjs"
import {seeder} from '../../database/test_seed.mjs'

let mongod
let uri

describe("removeAllReports DAO Tests", function () {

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
            await signalementController.removeReportById(1)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }
        finally {
            await mongoose.connect(uri)
        }

    })

    it("CT2 remove signalement 1 OK", async () => {
        
        let deletedCount = await signalementController.removeReportById(1)
        assert.equal(deletedCount, 1)
    })


    it("CT3 remove Id non existant", async () => {
        
        let deletedCount = await signalementController.removeReportById(67)
        assert.equal(deletedCount, 0)
    })

    it("CT4 remove Id invalide 0", async () => {

        try{
            await signalementController.removeReportById(0)
            assert(false)
        }catch(err){
            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT5 remove id type invalide", async () => {
        
        try{
            await signalementController.removeReportById("nolan grillade")
            assert(false)
        }catch(err){
            assert.equal(err.name, "Bad Format Error")
        }


    })


    it("CT6 remove id null", async () => {
        
        try{
            await signalementController.removeReportById(null)
            assert(false)
        }catch(err){
            assert.equal(err.name, "Illegal Argument Error")
        }


    })




})