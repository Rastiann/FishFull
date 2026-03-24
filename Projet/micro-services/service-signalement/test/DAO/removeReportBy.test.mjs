import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after } from "node:test"

import signalementModel from "../../api/model/signalementModel.mjs"
import signalementDAO from "../../api/dao/signalementDAO.mjs"

let mongod
let maConnexion
let uri

describe("removeAllReports DAO Tests", function () {

    before(async () => {
        
        await mongoose.connection.close()
        const {MongoMemoryServer} = await import('mongodb-memory-server')
        mongod = await MongoMemoryServer.create();
        uri = mongod.getUri();
        maConnexion = await mongoose.connect(uri)
    })

    beforeEach(async () => {
        /*await userDAO.removeAll()
        */
    })

    after(async () => {
        await mongod.stop()
        maConnexion.disconnect()
        
    })

    it("CT1 bd pas active", async () => {

        await mongoose.connection.close()
        try {
            await signalementDAO.removeReportById(1)
            assert(false)
        } catch (err) {
            assert.equal(err, 'BD Inaccessible Error')
        }
        maConnexion = await mongoose.connect(uri)

    })

    it("CT2 remove signalement 1 OK", async () => {
        
        deletedCount = await signalementDAO.removeReportById(1)
        assert.equal(deletedCount, 1)


    })


    it("CT3 remove Id non existant", async () => {
        
        deletedCount = await signalementDAO.removeReportById(67)
        assert.equal(deletedCount, 0)
        

    })

    it("CT4 remove Id invalide 0", async () => {
        

        try{
            await signalementDAO.removeReportById(0)
            assert(false)
        }catch(err){
            assert.equal(err, "Illegal Argument Error")
        }
        
        


    })

    it("CT5 remove id type invalide", async () => {
        
        try{
            await signalementDAO.removeReportById("nolan grillade")
            assert(false)
        }catch(err){
            assert.equal(err, "Bad Format Error")
        }


    })


    it("CT6 remove id null", async () => {
        
        try{
            await signalementDAO.removeReportById(null)
            assert(false)
        }catch(err){
            assert.equal(err, "Illegal Argument Error")
        }


    })




})