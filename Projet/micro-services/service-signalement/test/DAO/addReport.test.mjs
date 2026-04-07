"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, after, mock } from "node:test"
import SignalementModel from '../../api/model/signalementModel.mjs';
import signalementDAO from "../../api/dao/signalementDAO.mjs"

let mongod
let uri


describe("addReport DAO Tests", function () {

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

    //Tests méthode addReport

    it("CT1 bd pas active", async () => {

        await mongoose.connection.close()
        try {
            await signalementDAO.addReport("alice@example.com", { latitude: 54.6, longitude: 5.6 }, "Pollution", "la description") //pour le type je sais pas comment ça fonctionne les enum donc je sais pas s'il faut mettre juste un string
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'BD Inaccessible Error')
            assert.equal(err.message, 'BD inaccessible')
        } finally {
            await mongoose.connect(uri)
        }

    })

    it("CT2 Ajout OK", async () => {

        const fakeDate = new Date("2026-01-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        const obj = new SignalementModel({
            _id: 1,
            date: fakeDate,
            mail: "alice@example.com",
            localisation: { latitude: 90.0, longitude: 180.0 },
            type: "Pollution",
            description: "la description"
        })


        const obj_dao = await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
        mock.restoreAll()

        assert.deepEqual(obj_dao, obj)
    })


    it("CT3 mail invalide", async () => {


        const obj = new SignalementModel({
            mail: "465941",
            localisation: { latitude: 54.6, longitude: 5.6 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'Bad Format Error')
            assert.equal(err.message, 'format invalide')
        }


    })


    it("CT4 bad latitude argument", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: -90.1, longitude: 5.6 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')
        }

    })

    it("CT5 bad latitude argument 2", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 90.1, longitude: 5.6 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')
        }


    })

    it("CT6 bad longitude argument", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 45.2, longitude: -180.1 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')
        }


    })

    it("CT7 bad longitude argument 2", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 45.2, longitude: 180.1 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')

        }


    })


    it("CT8 type invalide", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 45.2, longitude: 4.5 },
            type: "test",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Bad Format Error')
             assert.equal(err.message, 'format invalide')
        }


    })

    it("CT9 description vide", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 45.2, longitude: 2.6 },
            type: "Pollution"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Bad Format Error')
            assert.equal(err.message, 'format invalide')
        }


    })

    it("CT10 latitude vide", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { longitude: 4.5 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')
        }

    })

    it("CT11 longitude vide", async () => {

        const obj = new SignalementModel({
            mail: "alice@example.com",
            localisation: { latitude: 42.5 },
            type: "Pollution",
            description: "la description"
        })

        try {
            await signalementDAO.addReport(obj.mail, obj.localisation, obj.type, obj.description)
            assert(false)
        } catch (err) {
            assert.ok(err.name, 'Illegal Argument Error')
            assert.equal(err.message, 'illegal argument')
        }

    })

})
