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

describe("deleteSignalements Route Tests", function () {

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

    it("CT1 delete /signalement/password  microservice pas actif", async ()=> {
        
        //TEST PROXY
    })

    it("CT2 delete /signalement/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/${PASSWORD}`)

        assert.equal(response.status,200)
        

    });

    it("CT3 delete /signalement/salutjexistepas", async ()=> {
        
        const response = await requestWithSupertest.delete(`/salutjexistepas`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "invalid password"})
        

    });


    it("CT4 delete /signalement/", async ()=> {
        
        //SI PAS DE PASSWORD ALORS ROUTE DELETE /signalement/ PAS APPELE DONC PAS DE TEST

        //const response = await requestWithSupertest.delete(`/`)
        //
        //assert.equal(response.status,400)
        //assert.deepEqual(response.body,{message: "illegal argument"})
        

    });

    it("CT5 delete /signalement/password  bd pas active", async ()=> {
        
        await mongoose.connection.close()

        const response = await requestWithSupertest.delete(`/${PASSWORD}`)

        assert.equal(response.status,500)

        maConnexion = await mongoose.connect(uri)
        
    });

})