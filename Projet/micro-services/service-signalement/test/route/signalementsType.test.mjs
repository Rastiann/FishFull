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

describe("get signalements Type Route Tests", function () {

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

    it("CT1  get /signalement/type", async ()=> {
        
        const response = await requestWithSupertest.get("/fishfull/signalement/type")
        

        data = ["Pollution", "Autre", "Espece Inhabituelle", "Concentration Inhabituelle"]

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, data)

    })

    it("CT2 get /signalement/type bd pas active", async ()=> {
        

        const response = await requestWithSupertest.get(`/fishfull/signalement/type`)

        assert.equal(response.status,500)
        
        maConnexion = await mongoose.connect(uri)


    });

     it("CT3 get /signalement/type micro service pas actif", async ()=> {
        

        //TODO


    });

    

})