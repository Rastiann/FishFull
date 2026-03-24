import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after } from "node:test"

import signalementDAO from "../../api/dao/signalementDAO.mjs"

let mongod
let maConnexion
let uri

describe("findAllRepors DAO Tests", function () {

    before(async () => {
    
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close()
        }
        const { MongoMemoryServer } = await import('mongodb-memory-server')
        mongod = await MongoMemoryServer.create({
            binary: {
                version: "6.0.5" // version stable
            }
        });
        uri = mongod.getUri()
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

    it("CT1 All reports with an active bd", async () => {
        
        //TEMPORAIRE 
        const reports = [
            {
              "mail": "alice@example.com",
              "localisation": { "latitude": 48.8566, "longitude": 2.3522 },
              "type": "Pollution",
              "description": "Eau trouble avec présence de déchets plastiques"
            },
            {
              "mail": "bob@example.com",
              "localisation": { "latitude": 43.2965, "longitude": 5.3698 },
              "type": "Poisson mort",
              "description": "Plusieurs poissons morts observés près du port"
            },
            {
              "mail": "charlie@example.com",
              "localisation": { "latitude": 45.7640, "longitude": 4.8357 },
              "type": "Espèce invasive",
              "description": "Observation d'une espèce inhabituelle"
            }
        ]

        const res = await signalementDAO.findAllReports()
        assert.deepEqual(res, reports)

    
        
    })

    it("CT2 bd pas active", async () => {

        await mongoose.connection.close()
        try {
            await signalementDAO.findAllReports()
            assert(false)
        } catch (err) {
            assert.equal(err, 'BD Inaccessible Error')
        }


    })


})