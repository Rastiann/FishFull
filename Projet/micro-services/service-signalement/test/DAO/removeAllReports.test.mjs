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
            await signalementDAO.removeAllReports()
            assert(false)
        } catch (err) {
            assert.equal(err, 'BD Inaccessible Error')
        }
        maConnexion = await mongoose.connect(uri)

    })

    it("CT2 BD remplie", async () => {
        
        deletedCount = await signalementDAO.removeAllReports()
        assert.equal(deletedCount, 3)


    })


    it("CT3 BD vide", async () => {
        
        await signalementModel.deleteMany({})

        deletedCount = await signalementDAO.removeAllReports()
        assert.equal(deletedCount, 0)
        

    })

    


})