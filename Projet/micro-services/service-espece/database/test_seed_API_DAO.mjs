import mongoose from 'mongoose'
import { schemaZoneGeo, schemaEspece } from '../api/dao/apiExterneDAO.mjs'

const testDataZoneGeo1 = [
    {
      "name": "OceanWorld",
      "parent": null,
      "children": ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Baltic Sea"]
    },
    {
      "name": "Atlantic Ocean",
      "parent": "OceanWorld",
      "children": ["North Atlantic Ocean", "South Atlantic Ocean"]
    },
    {
      "name": "Pacific Ocean",
      "parent": "OceanWorld",
      "children": ["North Pacific Ocean", "South Pacific Ocean"]
    },
    {
      "name": "Indian Ocean",
      "parent": "OceanWorld",
      "children": []
    },
    {
      "name": "Baltic Sea",
      "parent": "OceanWorld",
      "children": ["Baelt Sea"]
    },
    {
      "name": "North Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "children": ["Bay of Biscay"]
    },
    {
      "name": "South Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "children": []
    },
    {
      "name": "North Pacific Ocean",
      "parent": "Pacific Ocean",
      "children": []
    },
    {
      "name": "South Pacific Ocean",
      "parent": "Pacific Ocean",
      "children": ["Bass Strait"]
    },
    {
      "name": "Baelt Sea",
      "parent": "Baltic Sea",
      "children": []
    },
    {
      "name": "Bay of Biscay",
      "parent": "North Atlantic Ocean",
      "children": []
    },
    {
      "name": "Bass Strait",
      "parent": "South Pacific Ocean",
      "children": []
    }
]

const testDataZoneGeo2 = [
    {
    "name": "OceanWorld",
    "parent": null,
    "children": ["Atlantic Ocean", "Pacific Ocean", "Baltic Sea"]
  },
  {
    "name": "Atlantic Ocean",
    "parent": "OceanWorld",
    "children": ["North Atlantic Ocean", "South Atlantic Ocean"]
  },
  {
    "name": "Pacific Ocean",
    "parent": "OceanWorld",
    "children": ["North Pacific Ocean", "South Pacific Ocean"]
  },
  {
    "name": "Baltic Sea",
    "parent": "OceanWorld",
    "children": ["Baelt Sea"]
  },
  {
    "name": "North Atlantic Ocean",
    "parent": "Atlantic Ocean",
    "children": []
  },
  {
    "name": "South Atlantic Ocean",
    "parent": "Atlantic Ocean",
    "children": []
  },
  {
    "name": "North Pacific Ocean",
    "parent": "Pacific Ocean",
    "children": []
  },
  {
    "name": "South Pacific Ocean",
    "parent": "Pacific Ocean",
    "children": []
  },
  {
    "name": "Baelt Sea",
    "parent": "Baltic Sea",
    "children": []
  }
]

const testDataZoneGeo3 = [
    
]

//version diférretne car modif des tests
const testDataZoneGeo4 = [
    {
      "name": "OceanWorld",
      "parent": null,
      "children": ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Baltic Sea"]
    },
    {
      "name": "Atlantic Ocean",
      "parent": "OceanWorld",
      "children": ["North Atlantic Ocean", "South Atlantic Ocean"]
    },
    {
      "name": "Pacific Ocean",
      "parent": "OceanWorld",
      "children": ["North Pacific Ocean", "South Pacific Ocean"]
    },
    {
      "name": "Indian Ocean",
      "parent": "OceanWorld",
      "children": []
    },
    {
      "name": "Baltic Sea",
      "parent": "OceanWorld",
      "children": ["Baelt Sea"]
    },
    {
      "name": "North Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "children": []
    },
    {
      "name": "South Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "children": []
    },
    {
      "name": "North Pacific Ocean",
      "parent": "Pacific Ocean",
      "children": []
    },
    {
      "name": "South Pacific Ocean",
      "parent": "Pacific Ocean",
      "children": []
    },
    {
      "name": "Baelt Sea",
      "parent": "Baltic Sea",
      "children": []
    }
]

const testDataZonePoisson1 = [
    {
        "class": "Teleostei",
        "date_year": 2014,
        "localisation" : {
          "latitude": -18.6,
          "longitude": 146.49
        },
        "family": "Epinephelidae",
        "genus": "Plectropomus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Plectropomus leopardus",
        "vernacularName": null,
        "species": "Plectropomus leopardus",
        "speciesid": 218261,
        "zoneGeo": ["Bay of Biscay"]
    },
    {
        "class": "Aves",
        "date_year": 1980,
        "localisation" : {
          "latitude": -38.4151,
          "longitude": 145.0846
        },
        "family": "Pelecanidae",
        "genus": "Pelecanus",
        "order": "Pelecaniformes",
        "phylum": "Chordata",
        "scientificName": "Pelecanus conspicillatus",
        "vernacularName": null,
        "species": "Pelecanus conspicillatus",
        "speciesid": 343934,
        "zoneGeo": ["Bay of Biscay"]
    },
    {
        "class": "Teleostei",
        "date_year": 2014,
        "localisation" : {
          "latitude": 43.7685,
          "longitude": -59.163333
        },
        "family": "Cottidae",
        "genus": "Myoxocephalus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Myoxocephalus octodecemspinosus",
        "vernacularName": null,
        "species": "Myoxocephalus octodecemspinosus",
        "speciesid": 159520,
        "zoneGeo": ["Bay of Biscay"]
    },
    {
        "class": "Teleostei",
        "date_year": 2010,
        "localisation" : {
          "latitude": 58.2212,
          "longitude": -0.536
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["Bay of Biscay"]
    },
    {
        "class": "Teleostei",
        "date_year": 2020,
        "localisation" : {
          "latitude": 55.8828,
          "longitude": 15.5672
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["Bay of Biscay"]
    }
]

const testDataZonePoisson2 = [
    {
        "class": "Aves",
        "date_year": 1980,
        "localisation" : {
          "latitude": -38.4151,
          "longitude": 145.0846
        },
        "family": "Pelecanidae",
        "genus": "Pelecanus",
        "order": "Pelecaniformes",
        "phylum": "Chordata",
        "scientificName": "Pelecanus conspicillatus",
        "vernacularName": null,
        "species": "Pelecanus conspicillatus",
        "speciesid": 343934,
        "zoneGeo": ["Bay of Biscay"]
    },
    {
        "class": "Teleostei",
        "date_year": 2010,
        "localisation" : {
          "latitude": 58.2212,
          "longitude": -0.536
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["Bay of Biscay"]
    }
]

const testDataZonePoisson3 = [
    
]

const testDataTab = {

    1 : testDataZoneGeo1,
    2 : testDataZoneGeo2,
    3 : testDataZoneGeo3,
    4 : testDataZonePoisson1,
    5 : testDataZonePoisson2,
    6 : testDataZonePoisson3,
    7 : testDataZoneGeo4
}

const seeder = async (num) => {

  let model

  if (num < 4){
    
    model = mongoose.model('zonegeo', schemaZoneGeo)
  }
  else {

    model = mongoose.model('especes', schemaEspece)
  }

  await model.deleteMany({})

  if (num != 3 && num != 6){
    await model.insertMany(testDataTab[num])
  }
  
}

export { seeder, testDataTab }
