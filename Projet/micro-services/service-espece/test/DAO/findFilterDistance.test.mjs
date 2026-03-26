"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, mock } from "node:test"
import {seeder, testDataTab} from '../../database/test_seed_espece.mjs'
import especesDAO from "../../api/dao/especeDAO.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findFilterDistance DAO Tests", function () {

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

    //Tests méthode findAllSpecies

    it("CT1 bd inactive", async () => {

        await mongoose.connection.close()
        try {
            await especesDAO.findFilterCladistique([43.0, 5.0,1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }
        

    })

    it("CT2 valid options", async () => {
        
        const species = EspeceModel(testDataTab[2])

        const res = await especesDAO.findFilterDistance([43.0, 5.0, 1])

        assert.deepEqual(res, species)


    })

    it("CT3 bad latitude", async () => {
        
        try {
            await especesDAO.findFilterDistance([-91.5, 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT4 bad latitude 2", async () => {
        
        try {
            await especesDAO.findFilterDistance([91.5, 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT5 bad latitude format", async () => {
        
        try {
            await especesDAO.findFilterDistance(["yo", 5.0, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT6 bad longitude", async () => {
        
        try {
            await especesDAO.findFilterDistance([43, -181, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT7 bad longitude 2", async () => {
        
        try {
            await especesDAO.findFilterDistance([43, 181, 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT8 bad longitude format", async () => {
        
        try {
            await especesDAO.findFilterDistance([43, "yo", 1])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })

    it("CT9 bad distance number", async () => {
        
        try {
            await especesDAO.findFilterDistance([43.0, 5.0, 0])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT10 bad distance format", async () => {
        
        try {
            await especesDAO.findFilterDistance([43.0, 5.0, "lul"])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })



})
