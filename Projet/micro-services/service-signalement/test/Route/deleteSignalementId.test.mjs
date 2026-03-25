"use strict"
import { describe, it, before, beforeEach, after } from "node:test"
import supertest from "supertest"
import server from "../../server.mjs"
import mongoose from "mongoose";
import assert from "node:assert";
import {seeder, testDataTab} from '../../database/test_seed.mjs'

let mongod=null
let maConnexion = null
let uri
const requestWithSupertest = supertest(server)

const PASSWORD = "secret-pass-sae-fish"

describe("deleteSignalementId Route Tests", function () {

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
    
    it("CT1 delete /signalement/1/microservicepasactive", async ()=> {
        
        //TEST PROXY
    })

    it("CT2 delete /signalement/1/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/1/${PASSWORD}`)

        assert.equal(response.status,200)
        

    });

    it("CT3 delete /signalement/67/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/67/${PASSWORD}`)

        assert.equal(response.status,404)
        assert.deepEqual(response.body,{message: "report not found"})
        

    });


    it("CT4 delete /signalement/0/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/0/${PASSWORD}`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "illegal argument"})
        

    });

    it("CT5 delete /signalement/test/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/test/${PASSWORD}`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "format invalide"})
        

    });

    //TEST ABONADONNE VOIR FICHIER TEST MD
    it("CT6 delete /signalement/1/", async ()=> {
        
        //const response = await requestWithSupertest.delete(`/1/`)
        //
        //assert.equal(response.status,400)
        //assert.deepEqual(response.body,{message: "illegal argument"})
        

    });


    it("CT7 delete /signalement/1/bonjour", async ()=> {
        
        const response = await requestWithSupertest.delete(`/1/bonjour`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "invalid password"})
        

    });


    it("CT8 delete /signalement/1/bdpasactive", async ()=> {
        
        await mongoose.connection.close()
        const response = await requestWithSupertest.delete(`/1/${PASSWORD}`)

        assert.equal(response.status,500)
        
    
    });
})