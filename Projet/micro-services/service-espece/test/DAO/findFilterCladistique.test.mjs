"use strict"
import { describe, it, before, beforeEach, after } from "node:test"
import {seeder, testDataTab} from '../../database/test_seed.mjs'
import mongoose from "mongoose";
import assert from "node:assert";
import especesDAO from "../../api/dao/especeDAO.mjs"
import especeModel from "../../api/model/especeModel.mjs";

let mongod
let uri

describe("findAllSpecies DAO Tests", function () {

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

    it("CT1 inactive BD", async () => {

        const options = [43.0,5.0,1]
        await mongoose.connection.close()
        try {
            await especesDAO.findFilterCladistique(options)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }

    })

    it("CT2 cladistique without options", async () => {
        options = []
        
        try {
            await especesDAO.findFilterCladistique(options)
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    })

    it("CT3 cladistique with one option", async () => {
        options = [Chordata]
        
        try {
            await especesDAO.findFilterCladistique(options)
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }
    })

})