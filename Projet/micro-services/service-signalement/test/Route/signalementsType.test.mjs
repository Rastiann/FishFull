"use strict"
import { describe, it, before, beforeEach, after } from "node:test"
import supertest from "supertest"
import server from "../../server.mjs"
import assert from "node:assert";
import signalementModel from "../../api/model/signalementModel.mjs"

const requestWithSupertest = supertest(server)

describe("get signalements Type Route Tests", function () {

    it("CT1  get /signalement/type", async ()=> {
        
        const response = await requestWithSupertest.get("/type")
        
        const data = signalementModel.TYPES

        assert.equal(response.status, 200)
        assert.deepEqual(response.body, data)

    })

    it("CT2 get /type bd pas active", async ()=> {
        
        //pas besoin de bd pour ce test car on a notre enumeration en local
        
    });

     it("CT3 get /signalement/type micro service pas actif", async ()=> {
        

        //TEST PROXY


    });

    

})