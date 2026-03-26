import mongoose from 'mongoose'
import { schemaZoneGeo, schemaEspece } from '../api/dao/apiExterneDAO.mjs'

const testDataZoneGeo1 = [
    {
      "name": "OceanWorld",
      "parent": null,
      "Children": ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Baltic Sea"]
    },
    {
      "name": "Atlantic Ocean",
      "parent": "OceanWorld",
      "Children": ["North Atlantic Ocean", "South Atlantic Ocean"]
    },
    {
      "name": "Pacific Ocean",
      "parent": "OceanWorld",
      "Children": ["North Pacific Ocean", "South Pacific Ocean"]
    },
    {
      "name": "Indian Ocean",
      "parent": "OceanWorld",
      "Children": []
    },
    {
      "name": "Baltic Sea",
      "parent": "OceanWorld",
      "Children": ["Baelt Sea"]
    },
    {
      "name": "North Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "Children": ["Bay of Biscay"]
    },
    {
      "name": "South Atlantic Ocean",
      "parent": "Atlantic Ocean",
      "Children": []
    },
    {
      "name": "North Pacific Ocean",
      "parent": "Pacific Ocean",
      "Children": []
    },
    {
      "name": "South Pacific Ocean",
      "parent": "Pacific Ocean",
      "Children": ["Bass Strait"]
    },
    {
      "name": "Baelt Sea",
      "parent": "Baltic Sea",
      "Children": []
    },
    {
      "name": "Bay of Biscay",
      "parent": "North Atlantic Ocean",
      "Children": []
    },
    {
      "name": "Bass Strait",
      "parent": "South Pacific Ocean",
      "Children": []
    }
]

const testDataZoneGeo2 = [
    {
    "name": "OceanWorld",
    "parent": null,
    "Children": ["Atlantic Ocean", "Pacific Ocean", "Baltic Sea"]
  },
  {
    "name": "Atlantic Ocean",
    "parent": "OceanWorld",
    "Children": ["North Atlantic Ocean", "South Atlantic Ocean"]
  },
  {
    "name": "Pacific Ocean",
    "parent": "OceanWorld",
    "Children": ["North Pacific Ocean", "South Pacific Ocean"]
  },
  {
    "name": "Baltic Sea",
    "parent": "OceanWorld",
    "Children": ["Baelt Sea"]
  },
  {
    "name": "North Atlantic Ocean",
    "parent": "Atlantic Ocean",
    "Children": []
  },
  {
    "name": "South Atlantic Ocean",
    "parent": "Atlantic Ocean",
    "Children": []
  },
  {
    "name": "North Pacific Ocean",
    "parent": "Pacific Ocean",
    "Children": []
  },
  {
    "name": "South Pacific Ocean",
    "parent": "Pacific Ocean",
    "Children": ["Bass Strait"]
  },
  {
    "name": "Baelt Sea",
    "parent": "Baltic Sea",
    "Children": []
  },
  {
    "name": "Bass Strait",
    "parent": "South Pacific Ocean",
    "Children": []
  }
]

const testDataZoneGeo3 = [
    
]

const testDataZonePoisson1 = [
    {
        "class": "Teleostei",
        "date_year": 2014,
        "coordonate": {
            "decimalLatitude": -18.6,
            "decimalLongitude": 146.49
        },
        "family": "Epinephelidae",
        "genus": "Plectropomus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Plectropomus leopardus",
        "vernacularName": null,
        "species": "Plectropomus leopardus",
        "speciesid": 218261,
        "zoneGeo": ["Coastal Waters Of Great Barrier Reef"]
    },
    {
        "class": "Aves",
        "date_year": 1980,
        "coordonate": {
            "decimalLatitude": -38.4151,
            "decimalLongitude": 145.0846
        },
        "family": "Pelecanidae",
        "genus": "Pelecanus",
        "order": "Pelecaniformes",
        "phylum": "Chordata",
        "scientificName": "Pelecanus conspicillatus",
        "vernacularName": null,
        "species": "Pelecanus conspicillatus",
        "speciesid": 343934,
        "zoneGeo": ["Bass Strait"]
    },
    {
        "class": "Teleostei",
        "date_year": 2014,
        "coordonate": {
            "decimalLatitude": 43.7685,
            "decimalLongitude": -59.163333
        },
        "family": "Cottidae",
        "genus": "Myoxocephalus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Myoxocephalus octodecemspinosus",
        "vernacularName": null,
        "species": "Myoxocephalus octodecemspinosus",
        "speciesid": 159520,
        "zoneGeo": ["North Atlantic Ocean"]
    },
    {
        "class": "Teleostei",
        "date_year": 2010,
        "coordonate": {
            "decimalLatitude": 58.2212,
            "decimalLongitude": -0.536
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["North Sea"]
    },
    {
        "class": "Teleostei",
        "date_year": 2020,
        "coordonate": {
            "decimalLatitude": 55.8828,
            "decimalLongitude": 15.5672
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["Baltic Sea"]
    }
]

const testDataZonePoisson2 = [
    {
        "class": "Teleostei",
        "date_year": 2014,
        "coordonate": {
            "decimalLatitude": -18.6,
            "decimalLongitude": 146.49
        },
        "family": "Epinephelidae",
        "genus": "Plectropomus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Plectropomus leopardus",
        "vernacularName": null,
        "species": "Plectropomus leopardus",
        "speciesid": 218261,
        "zoneGeo": ["Coastal Waters Of Great Barrier Reef"]
    },
    {
        "class": "Teleostei",
        "date_year": 2014,
        "coordonate": {
            "decimalLatitude": 43.7685,
            "decimalLongitude": -59.163333
        },
        "family": "Cottidae",
        "genus": "Myoxocephalus",
        "order": "Perciformes",
        "phylum": "Chordata",
        "scientificName": "Myoxocephalus octodecemspinosus",
        "vernacularName": null,
        "species": "Myoxocephalus octodecemspinosus",
        "speciesid": 159520,
        "zoneGeo": ["North Atlantic Ocean"]
    },
    {
        "class": "Teleostei",
        "date_year": 2010,
        "coordonate": {
            "decimalLatitude": 58.2212,
            "decimalLongitude": -0.536
        },
        "family": "Clupeidae",
        "genus": "Clupea",
        "order": "Clupeiformes",
        "phylum": "Chordata",
        "scientificName": "Clupea harengus",
        "vernacularName": null,
        "species": "Clupea harengus",
        "speciesid": 126417,
        "zoneGeo": ["North Sea"]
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
    6 : testDataZonePoisson3
}

const seeder = async (num) => {

  let model

  if (num < 4){
    
    model = mongoose.model('zonegeo', schemaZoneGeo)
  }
  else {

    model = mongoose.model('especes', schemaZoneGeo)
  }

  await model.deleteMany({})

  if (num != 3 && num != 6){
    await model.insertMany(testDataTab[num])
  }
  
}

export { seeder, testDataTab }
