"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after} from "node:test"

import EspeceModel from "../../api/model/especeModel.mjs"
import ZoneGeoModel from "../../api/model/zoneGeoModel.mjs"
import {apiExterneDAO} from "../../api/dao/apiExterneDAO.mjs"


let mongod
let uri

describe("getPoissonZone DAO API", function () {

    before(async () => {
        
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close()
        }
        const { MongoMemoryServer } = await import('mongodb-memory-server')
        mongod = await MongoMemoryServer.create({
            binary: {
                version: "6.0.5"
            }
        });
        uri = mongod.getUri()
        await mongoose.connect(uri)
    })

    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    })


    it("CT1 API inactive", async ()=> {

        const stubAPI = async()=>{
            let obj = {}
            return obj
        }

        let latitude = 10.9
        let longitude = 10.5

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude, stubAPI)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "API Inaccessible")
        }
    })

    it("CT2 OK", async ()=> {

        const stubAPI = async()=>{
            let obj = {"ocean":{"name":"Bay of Biscay"}}
            let reponse = new Response(JSON.stringify(obj), {status : 200})
            return reponse
        }

        let latitude = 40.1
        let longitude = -30.1

        let res = await apiExterneDAO.getPoissonZone(latitude, longitude, stubAPI)
        
        assert.equal(res, "Bay of Biscay")

    })

    it("CT3 latitude trop basse", async ()=> {

        let latitude = -245.0
        let longitude = -30.1

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT4 latitude trop haute", async ()=> {

        let latitude = 93.8
        let longitude = -30.1

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT5 latitude null", async ()=> {

        let latitude = undefined
        let longitude = -30.1

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "Bad Format Error")
        }
    })

    it("CT6 longitude trop basse", async ()=> {

        let latitude = 40.1
        let longitude = -330.1

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT7 longitude trop haute", async ()=> {

        let latitude = 40.1
        let longitude = 350.1

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT8 longitude null", async ()=> {

        let latitude = 40.1
        let longitude = undefined

        try {

            await apiExterneDAO.getPoissonZone(latitude, longitude)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "Bad Format Error")
        }
    })

    it("CT9 OK mais pas de réponse", async()=> {

        const stubAPI = async()=>{
            let obj = {"status":{"value":"15"}}
            let reponse = new Response(JSON.stringify(obj), {status : 200})
            return reponse
        }

        let latitude = 20.0
        let longitude = 20.0

        try {

            console.log(await apiExterneDAO.getPoissonZone(latitude, longitude, stubAPI))
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "No API Answer Error")
        }
    })
})
