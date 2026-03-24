"use strict"
import { describe, it, before, beforeEach, after } from "node:test"
import supertest from "supertest"
import server from "../../server.mjs"
import mongoose from "mongoose";
import assert from "node:assert";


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
        maConnexion = await mongoose.connect(uri)
        
    })

    after(async () => {
        await mongod.stop()
        maConnexion.disconnect()

    })

    it("CT1 delete /signalement/password  microservice pas actif", async ()=> {
        
        //TODO
    })

    it("CT2 delete /signalement/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/${PASSWORD}`)

        assert.equal(response.status,200)
        

    });

    it("CT3 delete /signalement/salutjexistepas", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/salutjexistepas`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "invalid password"})
        

    });


    it("CT4 delete /signalement/", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "illegal argument"})
        

    });

    it("CT5 delete /signalement/password  bd pas active", async ()=> {
        
        await mongoose.connection.close()

        const response = await requestWithSupertest.delete(`/fishfull/signalement/${PASSWORD}`)

        assert.equal(response.status,500)

        maConnexion = await mongoose.connect(uri)
        
    });

})