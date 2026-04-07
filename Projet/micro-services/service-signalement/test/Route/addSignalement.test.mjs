"use strict"
import { describe, it, before, beforeEach, after, mock } from "node:test"
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose";
import assert from "node:assert";



let mongod=null
let maConnexion = null
let uri
const requestWithSupertest = supertest(server)

describe("addSignalement Route Tests", function () {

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

    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    
    })

    it("CT1 POST /signalement bd pas active", async ()=> {
        
        await mongoose.connection.close()

        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: 54.5,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,500)
        maConnexion = await mongoose.connect(uri)
    });

    it("CT2 POST /signalement OK", async ()=> {
        

        const fakeDate = new Date("2026-01-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        const obj = {
            date: "2026-01-01T00:00:00.000Z",
            mail: "alice@example.com",
                localisation: {
                    latitude: 54.5,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        mock.restoreAll()

        const obj_f ={
            id:1,
            date: "2026-01-01T00:00:00.000Z",
            mail: "alice@example.com",
                localisation: {
                    latitude: 54.5,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        assert.equal(response.status,200)
        assert.deepEqual(response.body, obj_f)
        

    });

    it("CT3 POST /signalement mail invalide", async ()=> {
        
        const obj = {
            mail: "67",
                localisation: {
                    latitude: 54.5,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "format invalide"})

    });


    it("CT4 POST /signalement latitude illegal", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -90.1,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "illegal argument"})

    });

    it("CT5 POST /signalement latitude illegal 2", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: 90.1,
                    longitude: 5.6
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "illegal argument"})

    });

    it("CT6 POST /signalement longitude illegal", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -54.5,
                    longitude: -180.1
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "illegal argument"})

    });

    it("CT7 POST /signalement longitude illegal 2", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -54.5,
                    longitude: 180.1
                },
                type: "Pollution",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "illegal argument"})

    });


    it("CT8 POST /signalement type invalide", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -54.5,
                    longitude: 5.6
                },
                type: "4545",
                description: "la description"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "format invalide"})

    });

    it("CT9 POST /signalement type invalide", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -54.5,
                    longitude: 5.6
                },
                type: "Pollution"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "format invalide"})

    });

    it("CT10 POST /signalement latitude null", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    longitude: 5.6
                },
                type: "Pollution"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "format invalide"})

    });

    it("CT11 POST /signalement longitude null", async ()=> {
        
        const obj = {
            mail: "alice@example.com",
                localisation: {
                    latitude: -54.5
                },
                type: "Pollution"
        }

        const response = await requestWithSupertest.post("/")
            .set('Content-type', 'application/json')
            .send(obj)
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "format invalide"})

    });


//    it("CT12 POST /signalement microserviceConnection false", async ()=> {
//        
//        //TODO
//
//    });








})