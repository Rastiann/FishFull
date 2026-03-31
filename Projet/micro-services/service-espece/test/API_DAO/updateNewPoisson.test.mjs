"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after, mock} from "node:test"

import EspeceModel from "../../api/model/especeModel.mjs"
import ZoneGeoModel from "../../api/model/zoneGeoModel.mjs"
import {apiExterneDAO, schemaEspece} from "../../api/dao/apiExterneDAO.mjs"
import { seeder, testDataTab } from "../../database/test_seed_API_DAO.mjs"
import { ApiInacException } from '../../exceptions/Exceptions.mjs';

let mongod
let uri

describe("updateNewZoneGeo DAO API", function () {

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
        
    })

    after(async () => {
        await mongoose.connection.close()
        await mongod.stop()
    })
    /*
    it ("tests", async()=> {

        const stubAPI = async()=>{
            let obj = {"ocean":{"name":"Bay of Biscay"}}
            let reponse = new Response(JSON.stringify(obj), {status : 200})
            return reponse
        }

        let model = mongoose.model('especes', schemaEspece)
        model.deleteMany({})
        let findEspeces = (await model.find()).map(elem => new EspeceModel(elem))

        console.log(findEspeces.length)

        apiExterneDAO.date = "2026-01-01"

        let res = await apiExterneDAO.updateNewPoisson(stubSousAPI)
        console.log(res)
        console.log(apiExterneDAO.date)

        
        findEspeces = (await model.find()).map(elem => new EspeceModel(elem))

        console.log(findEspeces.length)
    })*/

    
    it ("CT1 API inactive", async ()=> {

        const stubAPINull = async()=>{
            let obj = {}
            return obj
        }

        try {

            await apiExterneDAO.updateNewPoisson(stubAPINull)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "API Inaccessible")
        }

    })

    it ("CT2 BD inactive", async ()=> {

        await mongoose.connection.close()
        try {
            await apiExterneDAO.updateNewPoisson(stubAPI)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }
        finally {
            await mongoose.connect(uri)
        }

    })

    it ("CT3 BD déjà maj", async ()=> {

        const fakeDate = new Date("2026-03-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        // Vide la bd et la reremplie avec des données de tests
        await seeder(4)

        apiExterneDAO.date = "2026-01-01"

        let res = await apiExterneDAO.updateNewPoisson(stubAPI, stubSousAPI)

        let model = mongoose.model('especes', schemaEspece)
        let findEspeces = (await model.find()).map(elem => new EspeceModel(elem))

        assert.equal(res, 0)
        assert.equal(apiExterneDAO.date, "2026-03-01")
        assert.deepEqual(findEspeces, testDataTab[4].map(elem => new EspeceModel(elem)))

    })

    it ("CT4 BD pas encore maj", async ()=> {

        const fakeDate = new Date("2026-03-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        // Vide la bd et la reremplie avec des données de tests
        await seeder(5)

        apiExterneDAO.date = "2012-01-01"

        let res = await apiExterneDAO.updateNewPoisson(stubAPI, stubSousAPI)

        let model = mongoose.model('especes', schemaEspece)
        let findEspeces = (await model.find()).map(elem => new EspeceModel(elem))

        assert.equal(res, 3)
        assert.equal(apiExterneDAO.date, "2026-03-01")
        assert(deepEqualEspece(findEspeces, (testDataTab[4].map(elem => new EspeceModel(elem)))))
    })

    it ("CT5 BD vide", async ()=> {

        const fakeDate = new Date("2026-03-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        // Vide la bd et la reremplie avec des données de tests
        await seeder(6)

        apiExterneDAO.date = "1900-01-01"

        let res = await apiExterneDAO.updateNewPoisson(stubAPI, stubSousAPI)

        let model = mongoose.model('especes', schemaEspece)
        let findEspeces = (await model.find()).map(elem => new EspeceModel(elem))

        assert.equal(res, 5)
        assert.equal(apiExterneDAO.date, "2026-03-01")
        assert.deepEqual(findEspeces, testDataTab[4].map(elem => new EspeceModel(elem)))
    })

    it ("CT6 sous-API inactive", async ()=> {

        const stubAPINull = async()=>{
            throw new ApiInacException("PB API")
        }

        const fakeDate = new Date("2026-03-01T00:00:00.000Z")
        mock.method(Date, 'now', () => fakeDate.getTime())

        // Vide la bd et la reremplie avec des données de tests
        await seeder(6)

        apiExterneDAO.date = "1900-01-01"

        try {

            await apiExterneDAO.updateNewPoisson(stubAPI, stubAPINull)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "API Inaccessible")
        }

    })

})

const stubSousAPI = async(latitude, longitude) => {
    
    let obj = {"ocean":{"name":"Bay of Biscay"}}
    let reponse = new Response(JSON.stringify(obj), {status : 200})
    return reponse
    
}

//stub de l'API fonctionnelle
const stubAPI = async(url, options)=>{

    let id = url.split("startdate=")[1]

    let reponse = new Response(JSON.stringify({results : tabStub[id]}), {status : 200})
    return reponse
}

const tabStub = {
  "1900-01-01": [
        {
            "class": "Teleostei",
            "date_year": 2014,
            "decimalLatitude": -18.6,
            "decimalLongitude": 146.49,
            "family": "Epinephelidae",
            "genus": "Plectropomus",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Perciformes",
            "phylum": "Chordata",
            "scientificName": "Plectropomus leopardus",
            "species": "Plectropomus leopardus",
            "speciesid": 218261
        },
        {
            "class": "Aves",
            "date_year": 1980,
            "decimalLatitude": -38.4151,
            "decimalLongitude": 145.0846,
            "family": "Pelecanidae",
            "genus": "Pelecanus",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Pelecaniformes",
            "phylum": "Chordata",
            "scientificName": "Pelecanus conspicillatus",
            "species": "Pelecanus conspicillatus",
            "speciesid": 343934,
            "taxonRank": "species"
        },
        {
            "class": "Teleostei",
            "date_year": 2014,
            "decimalLatitude": 43.7685,
            "decimalLongitude": -59.163333,
            "family": "Cottidae",
            "genus": "Myoxocephalus",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Perciformes",
            "phylum": "Chordata",
            "scientificName": "Myoxocephalus octodecemspinosus",
            "species": "Myoxocephalus octodecemspinosus",
            "speciesid": 159520,
            "taxonRank": "species"
        },
        {
            "class": "Teleostei",
            "date_year": 2010,
            "decimalLatitude": 58.2212,
            "decimalLongitude": -0.536,
            "family": "Clupeidae",
            "genus": "Clupea",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Clupeiformes",
            "phylum": "Chordata",
            "scientificName": "Clupea harengus",
            "species": "Clupea harengus",
            "speciesid": 126417,
        },
        {
            "class": "Teleostei",
            "date_year": 2020,
            "decimalLatitude": 55.8828,
            "decimalLongitude": 15.5672,
            "family": "Clupeidae",
            "genus": "Clupea",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Clupeiformes",
            "phylum": "Chordata",
            "scientificName": "Clupea harengus",
            "species": "Clupea harengus",
            "speciesid": 126417,
        }
    ],
    "2012-01-01": [
        {
            "class": "Teleostei",
            "date_year": 2014,
            "decimalLatitude": -18.6,
            "decimalLongitude": 146.49,
            "family": "Epinephelidae",
            "genus": "Plectropomus",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Perciformes",
            "phylum": "Chordata",
            "scientificName": "Plectropomus leopardus",
            "species": "Plectropomus leopardus",
            "speciesid": 218261
        },
        {
            "class": "Teleostei",
            "date_year": 2014,
            "decimalLatitude": 43.7685,
            "decimalLongitude": -59.163333,
            "family": "Cottidae",
            "genus": "Myoxocephalus",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Perciformes",
            "phylum": "Chordata",
            "scientificName": "Myoxocephalus octodecemspinosus",
            "species": "Myoxocephalus octodecemspinosus",
            "speciesid": 159520,
            "taxonRank": "species"
        },
        {
            "class": "Teleostei",
            "date_year": 2020,
            "decimalLatitude": 55.8828,
            "decimalLongitude": 15.5672,
            "family": "Clupeidae",
            "genus": "Clupea",
            "kingdom": "Animalia",
            "marine": true,
            "order": "Clupeiformes",
            "phylum": "Chordata",
            "scientificName": "Clupea harengus",
            "species": "Clupea harengus",
            "speciesid": 126417,
        }
    ],
    "2026-01-01": []
}


const deepEqualEspece = (list1, list2) => {

  for (let i=0; i < list1.length; i++) {

    let verif = false

    for (let j=0; j < list2.length && !verif; j++) {

      if (equalEspece(list1[i], list2[j])) {

        verif = true
      }
    }

    if (!verif) {

      return false
    }
  }
  return true
}

const equalEspece = (obj1, obj2) => {

    if (obj1.speciesid != obj2.speciesid || obj1.scientificName != obj2.scientificName || obj1.zoneGeo.length != obj2.zoneGeo.length || obj1.vernacularName != obj2.vernacularName || obj1.phylum != obj2.phylum || obj1.class != obj2.class || obj1.order != obj2.order || obj1.family != obj2.family || obj1.genus != obj2.genus || obj1.species != obj2.species || obj1.date_year != obj2.date_year || obj1.localisation.latitude != obj2.localisation.latitude || obj1.localisation.longitude != obj2.localisation.longitude) {

      return false
    }

    for (let i=0; i < obj1.zoneGeo.length; i++) {

      let verif = false

      for (let j=0; j < obj2.zoneGeo.length; j++) {

        if (obj1.zoneGeo[i] == obj2.zoneGeo[j]) {

          verif = true
        }
      }

      if (!verif) {

        return false
      }
    }

  return true
}

