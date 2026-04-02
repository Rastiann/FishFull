"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, mock, beforeEach } from "node:test"
import { seeder, testDataTab, resultDataTab } from '../../database/test_seed_espece.mjs'
import especesDAO from "../../api/dao/especeDAO.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"

let mongod
let uri


describe("findFilterCladistique DAO Tests", function () {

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
            await especesDAO.findFilterCladistique([{niveau: "phylum", nom: "Chordata"}])
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        } finally {
            await mongoose.connect(uri)
        }

    })

    it("CT2 Cladistique without options", async () => {

        try {
            await especesDAO.findFilterCladistique([])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Illegal Argument Error")
        }

    })

    it("CT3 Cladistique with one option", async () => {

        const species = []
        resultDataTab.map(espece => { species.push(new EspeceModel(espece)) })
        const res = await especesDAO.findFilterCladistique([{niveau: "phylum", nom: "Chordata"}])
        // Sort expected by scientificName to match DAO sorting
        species.sort((a, b) => a.scientificName.localeCompare(b.scientificName))
        assert.deepEqual(res, species)

    })

    it("CT4 Cladistique with one invalid option", async () => {

        try {
            await especesDAO.findFilterCladistique([{niveau: "invalid", nom: "Chordata"}])
            assert(false)
        } catch (err) {
            assert.equal(err.name, "Bad Format Error")
        }

    })
})
