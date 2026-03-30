"use strict"
import mongoose from 'mongoose';
import assert from "node:assert"
import { describe, it, before, beforeEach, after} from "node:test"

import EspeceModel from "../../api/model/especeModel.mjs"
import ZoneGeoModel from "../../api/model/zoneGeoModel.mjs"
import {apiExterneDAO, schemaZoneGeo} from "../../api/dao/apiExterneDAO.mjs"
import { seeder, testDataTab } from "../../database/test_seed_API_DAO.mjs"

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

    
    it ("CT1 API inactive", async ()=> {

        const stubAPINull = async()=>{
            let obj = {}
            return obj
        }

        try {

            await apiExterneDAO.updateNewZoneGeo(stubAPINull)
            assert(false)
        }
        catch(err) {

            assert.equal(err.name, "API Inaccessible")
        }

    })

    it ("CT2 BD inactive", async ()=> {

        await mongoose.connection.close()
        try {
            await apiExterneDAO.updateNewZoneGeo(stubAPI)
            assert(false)
        } catch (err) {
            assert.equal(err.name, 'BD Inaccessible Error')
        }
        finally {
            await mongoose.connect(uri)
        }

    })

    it ("CT3 BD déjà maj", async ()=> {

        // Vide la bd et la reremplie avec des données de tests
        await seeder(1)

        let res = await apiExterneDAO.updateNewZoneGeo(stubAPI)

        let model = mongoose.model('zonegeo', schemaZoneGeo)
        let findZones = (await model.find()).map(elem => new ZoneGeoModel(elem))

        assert.equal(res, 0)
        assert.deepEqual(findZones, testDataTab[1].map(elem => new ZoneGeoModel(elem)))

    })

    it ("CT4 BD pas encore maj", async ()=> {

        // Vide la bd et la reremplie avec des données de tests
        await seeder(2)

        let res = await apiExterneDAO.updateNewZoneGeo(stubAPI)

        let model = mongoose.model('zonegeo', schemaZoneGeo)
        let findZones = (await model.find()).map(elem => new ZoneGeoModel(elem))

        assert.equal(res, 2)
        assert(deepEqualZoneGeo(findZones, (testDataTab[1].map(elem => new ZoneGeoModel(elem)))))
    })

    it ("CT5 BD vide", async ()=> {

        // Vide la bd et la reremplie avec des données de tests
        await seeder(3)

        let res = await apiExterneDAO.updateNewZoneGeo(stubAPI)

        let model = mongoose.model('zonegeo', schemaZoneGeo)
        let findZones = (await model.find()).map(elem => new ZoneGeoModel(elem))

        assert.equal(res, 12)
        assert.deepEqual(findZones, testDataTab[1].map(elem => new ZoneGeoModel(elem)))
    })

})

//stub de l'API fonctionnelle
const stubAPI = async(url, options)=>{

    let id = url.split("/")[5]

    let reponse = new Response(JSON.stringify(tabStub[id]), {status : 200})
    return reponse
    //new Response(JSON.stringify(tabStub[id]), {status:200})
}

const tabStub = {
  "1901": [
    { "MRGID": 1, "placeType": "General Sea Area", "preferredGazetteerName": "Atlantic Ocean" },
    { "MRGID": 2, "placeType": "Ocean", "preferredGazetteerName": "Pacific Ocean" },
    { "MRGID": 3, "placeType": "IHO Sea Area", "preferredGazetteerName": "Indian Ocean" },
    { "MRGID": 4, "placeType": "IHO Sea Area", "preferredGazetteerName": "Baltic Sea" }
  ],
  "1": [
    { "MRGID": 11, "placeType": "IHO Sea Area", "preferredGazetteerName": "North Atlantic Ocean" },
    { "MRGID": 12, "placeType": "IHO Sea Area", "preferredGazetteerName": "South Atlantic Ocean" }
  ],
  "11": [
    { "MRGID": 111, "placeType": "IHO Sea Area", "preferredGazetteerName": "Bay of Biscay" }
  ],
  "111": [],
  "12": [],
  "2": [
    { "MRGID": 21, "placeType": "IHO Sea Area", "preferredGazetteerName": "North Pacific Ocean" },
    { "MRGID": 22, "placeType": "IHO Sea Area", "preferredGazetteerName": "South Pacific Ocean" }
  ],
  "21": [],
  "22": [
    { "MRGID": 221, "placeType": "IHO Sea Area", "preferredGazetteerName": "Bass Strait" }
  ],
  "221": [],
  "3": [
    { "MRGID": 31, "placeType": "Archipelago", "preferredGazetteerName": "Amirantes" }
  ],
  "31": [],
  "4": [
    { "MRGID": 41, "placeType": "Sea", "preferredGazetteerName": "Baelt Sea" }
  ],
  "41": [
    { "MRGID": 411, "placeType": "Island", "preferredGazetteerName": "Als" }
  ],
  "411": []
}

const deepEqualZoneGeo = (list1, list2) => {

  for (let i=0; i < list1.length; i++) {

    let verif = false

    for (let j=0; j < list2.length && !verif; j++) {

      if (equalZoneGeo(list1[i], list2[j])) {

        verif = true
      }
    }

    if (!verif) {

      return false
    }
  }
  return true
}

const equalZoneGeo = (obj1, obj2) => {

    if (obj1.name != obj2.name || obj1.parent != obj2.parent || obj1.children.length != obj2.children.length) {

      return false
    }

    for (let i=0; i < obj1.children.length; i++) {

      let verif = false

      for (let j=0; j < obj2.children.length; j++) {

        if (obj1.children[i] == obj2.children[j]) {

          verif = true
        }
      }

      if (!verif) {

        return false
      }
    }

  return true
}