"use strict"
import { describe, it, before, beforeEach, after } from "node:test"
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose";
import assert from "node:assert";
import {seeder, testDataTab} from '../../database/test_seed.mjs'

let mongod=null
let maConnexion = null
let uri
const requestWithSupertest = supertest(server)

const PASSWORD = "secret-pass-sae-fish"

describe("get signalements Route Tests", function () {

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

    it("CT1 get /signalement/", async ()=> {
        
        //ROUTE PAS APPELEE 

        //const response = await requestWithSupertest.get("/")
        //
        //assert.equal(response.status, 400)
        //assert.deepEqual(response.body,{message: "password is required"})

    })

    it("CT2 get /signalement/password", async ()=> {
        
        const response = await requestWithSupertest.get(`/${PASSWORD}`)
    
        const reports = [
            {
              id: 1,
              date: "2026-01-01T00:00:00.000Z",
              mail: "alice@example.com",
              localisation: { "latitude": 48.8566, "longitude": 2.3522 },
              type: "Pollution",
              description: "Eau trouble avec présence de déchets plastiques"
            },
            {
              id: 2,
              date: "2026-01-01T00:00:00.000Z",
              mail: "bob@example.com",
              localisation: { "latitude": 43.2965, "longitude": 5.3698 },
              type: "Poisson mort",
              description: "Plusieurs poissons morts observés près du port"
            },
            {
              id: 3,
              date: "2026-01-01T00:00:00.000Z",
              mail: "charlie@example.com",
              localisation: { "latitude": 45.7640, "longitude": 4.8357 },
              type: "Espèce invasive",
              description: "Observation d'une espèce inhabituelle"
            }
        ]
        assert.equal(response.status,200)
        assert.deepEqual(response.body, reports)
        

    });

    it("CT3 get /signalements/secret-pass-sae-phish", async ()=> {
        
        const response = await requestWithSupertest.get(`/secret-pass-sae-phish`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "invalid password"})
        

    });


    it("CT4 get /signalements/errorbd", async ()=> {
        
        await mongoose.connection.close()

        const response = await requestWithSupertest.get(`/${PASSWORD}`)

        assert.equal(response.status,500)

        maConnexion = await mongoose.connect(uri)
        
    });

    it("CT5 get /signalements/errorms", async ()=> {
        
        //TEST PROXY
        
    });

})