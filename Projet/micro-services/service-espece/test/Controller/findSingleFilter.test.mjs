"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, beforeEach } from "node:test"
import {seeder, testDataTab, resultDataTab} from '../../database/test_seed_espece.mjs'
import especeController from "../../api/controller/especeController.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findSingleFilter Controller Tests", function () {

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

    beforeEach(async () => {
        // Vide la bd et la reremplie avec des données de tests
        await seeder()
    })

    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    })

    it("CT1 bd inactive", async () => {

        await mongoose.connection.close()
        try {
            await especeController.findSingleFilter("Lieu",["france-mediterranee"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
        

    })


    it("CT2 Lieu without options", async () => {
        
        try {
            await especeController.findSingleFilter("Lieu",[])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT3 Lieu with a correct option", async () => {
        
        const species = [new EspeceModel(resultDataTab[3]), new EspeceModel(resultDataTab[7]), new EspeceModel(resultDataTab[2])]

        const res = await especeController.findSingleFilter("Lieu",["france-mediterranee"])

        assert.deepEqual(res, species)


    })

    it("CT4 Lieu Invalid option", async () => {
        
        try {
            await especeController.findSingleFilter("Lieu",["jexistepas"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT5 Cladistique without options", async () => {
            
        try {
            await especeController.findSingleFilter("Cladistique", [])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT6 Cladistique with one option", async () => {
            
        const species = []
        resultDataTab.map(espece => { species.push(new EspeceModel(espece)) })
        // Sort by scientificName as DAO does
        species.sort((a, b) => a.scientificName.localeCompare(b.scientificName))

        const options = [{niveau : "phylum", nom :"Chordata"}]

        const res = await especeController.findSingleFilter("Cladistique", options)
        assert.deepEqual(res, species)
    
    })
    
    it("CT7 Cladistique with one option", async () => {
            
        try {
            await especeController.findSingleFilter("Cladistique", ["bonjour"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }
    
    })

     it("CT8 Distance with valid options", async () => {
            
        const species = [new EspeceModel(resultDataTab[2])]
    
        const res = await especeController.findSingleFilter("Distance", [43.0, 5.0, 1])
    
        assert.deepEqual(res, species)
    
    
    })
    
    it("CT9 bad latitude", async () => {
            
        try {
            await especeController.findSingleFilter("Distance", [-91.5, 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT10 bad latitude 2", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",[91.5, 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT11 bad latitude format", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",["abc", 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }
    
    })
    
    it("CT12 bad longitude", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",[43, -181, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT13 bad longitude 2", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",[43, 181, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT14 bad longitude format", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",[43, "xyz", 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }
    
    })
    
    it("CT15 bad distance number", async () => {
            
        try {
            await especeController.findSingleFilter("Distance", [43.0, 5.0, 0])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    
    })
    
    it("CT16 bad distance format", async () => {
            
        try {
            await especeController.findSingleFilter("Distance",[43.0, 5.0, "abc"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }
    
    })

    it("CT17 bad type format", async () => {
            
        try {
            await especeController.findSingleFilter("salut",[43.0,5.0,1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }
    
    })


})
