"use strict"
import { describe, it, before, after, beforeEach } from "node:test"
import {seeder, testDataTab, resultDataTab} from '../../database/test_seed_espece.mjs'
import supertest from "supertest"
import server from "../../app.mjs"
import mongoose from "mongoose";
import assert from "node:assert";
import EspeceModel from "../../api/model/especeModel.mjs"



let mongod=null
//let maConnexion = null
let uri
const requestWithSupertest = supertest(server)

describe("listing_filter_type_options Route Tests", function () {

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

    it("CT1 GET /listing/filter/Lieu/[france-mediterranee]", async ()=> {
        
        await mongoose.connection.close()

        const type = "Lieu"
        const options = ["france-mediterranee"]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})

        await mongoose.connect(uri)

        assert.equal(response.status,500)
        
    });

    it("CT2 GET /listing/filter/Lieu/[salutjexistepas]", async ()=> {
        

        const type = "Lieu"
        const options = ["salutjexistepas"]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
        

    });

    it("CT3 GET /listing/filter/Lieu/[france-mediterranee]", async ()=> {

        const type = "Lieu"
        const options = ["france-mediterranee"]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        const species = [new EspeceModel(resultDataTab[2]), new EspeceModel(resultDataTab[3]), new EspeceModel(resultDataTab[7])]

        const expected = species.sort((a,b) => a.scientificName.localeCompare(b.scientificName))

        assert.equal(response.status,200)
        assert.deepEqual(response.body, expected)

    });


    it("CT4 GET /listing/filter/Lieu/[]", async ()=> {
        
        const type = "Lieu"
        const options = []

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})

    });

    it("CT5 GET /listing/filter/Cladistique/[]", async ()=> {
        
        const type = "Cladistique"
        const options = []

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})

    });

    it("CT6 GET /listing/filter/Cladistique/['Chordata']", async ()=> {
        
        const species = []
        resultDataTab.map(espece => { species.push(new EspeceModel(espece)) })
        species.sort((a, b) => a.scientificName.localeCompare(b.scientificName))

        const type = "Cladistique"
        const options = [{niveau : "phylum", nom :"Chordata"}]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,200)
        assert.deepEqual(response.body, species)

    });

    it("CT7 GET /listing/filter/Cladistique/bonjour", async ()=> {
        
        const type = "Cladistique"
        const options = [{niveau: "invalid", nom: "Chordata"}]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})

    });


    it("CT8 GET /listing/filter/Distance/[43.O,5.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [43.0,5.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,200)
        assert.deepEqual(response.body, [new EspeceModel(resultDataTab[2])])

    });

    it("CT9 GET /listing/filter/Distance/[-91.O,5.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [-91.0,5.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})

    });

    it("CT10 GET /listing/filter/Distance/[91.O,5.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [91.0,5.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})

    });

    it("CT11 GET /listing/filter/Distance/[' ',5.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [' ',5.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    });

    it("CT12 GET /listing/filter/Distance/[43.O,-181.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [43.0,-181.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    });

    it("CT13 GET /listing/filter/Distance/[43.O,181.0,1]", async ()=> {
        
        const type = "Distance"
        const options = [43.0,181.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    });

    it("CT14 GET /listing/filter/Distance/[43.O,' ',1]", async ()=> {
        
        const type = "Distance"
        const options = [43.0," ",1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    });

    it("CT15 GET /listing/filter/Distance/[43.O,5.0,0]", async ()=> {
        
        const type = "Distance"
        const options = [43.0,5.0,0]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Illegal Argument Error"})
    });

    it("CT16 GET /listing/filter/Distance/[43.O,5.0,' ']", async ()=> {
        
        const type = "Distance"
        const options = [43.0,5.0," "]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    });

    it("CT17 GET /listing/filter/salut/[43.O,5.0,1]", async ()=> {
        
        const type = "salut"
        const options = [43.0,5.0,1]

        const response = await requestWithSupertest.post(`/listing/filter/${type}`)
            .set('Content-type', 'application/json')
            .send({options : options})
        
        assert.equal(response.status,400)
        assert.deepEqual(response.body, {message: "Bad Format Error"})
    });

    /*it("CT18 GET /listing/filter/salut/[43.O,5.0,1]", async ()=> {
        
        const type = "salut"
        const options = [43.0,5.0,1]

        const response = await requestWithSupertest.get(`/filter/${type}/${options}`)

        assert.equal(response.status,500)
        assert.deepEqual(response.body, {message: "format invalide"})
    });*/


})