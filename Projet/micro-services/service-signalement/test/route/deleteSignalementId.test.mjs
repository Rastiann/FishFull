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
        maConnexion = await mongoose.connect(uri)
        
    })

    after(async () => {
        await mongod.stop()
        maConnexion.disconnect()

    })

    it("CT1 delete /signalement/1/microservicepasactive", async ()=> {
        
        //TODO
    })

    it("CT2 delete /signalement/1/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/1/${PASSWORD}`)

        assert.equal(response.status,200)
        

    });

    it("CT3 delete /signalement/67/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/67/${PASSWORD}`)

        assert.equal(response.status,404)
        assert.deepEqual(response.body,{message: "report not found"})
        

    });


    it("CT4 delete /signalement/0/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/0/${PASSWORD}`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "illegal argument"})
        

    });

    it("CT5 delete /signalement/test/password", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/test/${PASSWORD}`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "illegal argument"})
        

    });

    //Je sais pas si la route est appelée si y'a pas de password
    it("CT6 delete /signalement/1/", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/1/`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "illegal argument"})
        

    });


    it("CT7 delete /signalement/1/bonjour", async ()=> {
        
        const response = await requestWithSupertest.delete(`/fishfull/signalement/1/bonjour`)

        assert.equal(response.status,400)
        assert.deepEqual(response.body,{message: "invalid password"})
        

    });


    it("CT8 delete /signalement/1/bdpasactive", async ()=> {
        
        await mongoose.connection.close()
        const response = await requestWithSupertest.delete(`/fishfull/signalement/1/bdpasactive`)

        assert.equal(response.status,500)
        maConnexion = await mongoose.connect(uri)
    
    });
})