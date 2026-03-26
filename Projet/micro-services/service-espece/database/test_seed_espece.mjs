import mongoose from 'mongoose'

const testDataTab = [
    {
        "speciesid": 1,
        "scientificName": "Salmo salar",
        "vernacularName": "Saumon atlantique",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Salmoniformes",
        "family": "Salmonidae",
        "genus": "Salmo",
        "species": "salar",
        "coordonate": { "decimalLatitude": 48.5, "decimalLongitude": -3.0 },
        "zoneGeo": ["france-atlantique-nord", "canada-atlantique-nord"],
        "date_year": 2022
    },
    {
        "speciesid": 2,
        "scientificName": "Gadus morhua",
        "vernacularName": "Morue",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Gadiformes",
        "family": "Gadidae",
        "genus": "Gadus",
        "species": "morhua",
        "coordonate": { "decimalLatitude": 50.0, "decimalLongitude": -4.0 },
        "zoneGeo": ["france-atlantique-nord", "espagne-atlantique-nord"],
        "date_year": 2021
    },
    {
        "speciesid": 3,
        "scientificName": "Thunnus thynnus",
        "vernacularName": "Thon rouge",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Scombriformes",
        "family": "Scombridae",
        "genus": "Thunnus",
        "species": "thynnus",
        "coordonate": { "decimalLatitude": 43.0, "decimalLongitude": 5.0 },
        "zoneGeo": ["france-mediterranee", "espagne-mediterranee"],
        "date_year": 2023
    },
    {
        "speciesid": 4,
        "scientificName": "Dicentrarchus labrax",
        "vernacularName": "Bar",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Moroniformes",
        "family": "Moronidae",
        "genus": "Dicentrarchus",
        "species": "labrax",
        "coordonate": { "decimalLatitude": 44.0, "decimalLongitude": 3.0 },
        "zoneGeo": ["france-mediterranee"],
        "date_year": 2020
    },
    {
        "speciesid": 5,
        "scientificName": "Esox lucius",
        "vernacularName": "Brochet",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Esociformes",
        "family": "Esocidae",
        "genus": "Esox",
        "species": "lucius",
        "coordonate": { "decimalLatitude": 47.0, "decimalLongitude": 2.0 },
        "zoneGeo": ["france"],
        "date_year": 2019
    },
    {
        "speciesid": 6,
        "scientificName": "Scomber scombrus",
        "vernacularName": "Maquereau",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Scombriformes",
        "family": "Scombridae",
        "genus": "Scomber",
        "species": "scombrus",
        "coordonate": { "decimalLatitude": 40.0, "decimalLongitude": -10.0 },
        "zoneGeo": ["espagne-atlantique-nord", "usa-cote-est"],
        "date_year": 2022
    },
    {
        "speciesid": 7,
        "scientificName": "Seriola lalandi",
        "vernacularName": "Sériole",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Carangiformes",
        "family": "Carangidae",
        "genus": "Seriola",
        "species": "lalandi",
        "coordonate": { "decimalLatitude": 34.0, "decimalLongitude": -118.0 },
        "zoneGeo": ["usa-cote-ouest"],
        "date_year": 2021
    },
    {
        "speciesid": 8,
        "scientificName": "Engraulis encrasicolus",
        "vernacularName": "Anchois",
        "phylum": "Chordata",
        "class": "Actinopterygii",
        "order": "Clupeiformes",
        "family": "Engraulidae",
        "genus": "Engraulis",
        "species": "encrasicolus",
        "coordonate": { "decimalLatitude": 41.0, "decimalLongitude": 2.0 },
        "zoneGeo": ["espagne-mediterranee", "france-mediterranee"],
        "date_year": 2020
    }
]

const testZoneGeoData = [
    {
        "name": "monde",
        "parent": null,
        "Children": ["europe", "amerique"]
    },  
    {   
        "name": "europe",
        "parent": "monde",
        "Children": ["france", "espagne"]
    },  
    {   
        "name": "france",
        "parent": "europe",
        "Children": ["france-atlantique-nord", "france-mediterranee"]
    },  
    {   
        "name": "espagne",
        "parent": "europe",
        "Children": ["espagne-atlantique-nord", "espagne-mediterranee"]
    },  
    {   
        "name": "amerique",
        "parent": "monde",
        "Children": ["etats-unis", "canada"]
    },  
    {   
        "name": "etats-unis",
        "parent": "amerique",
        "Children": ["usa-cote-est", "usa-cote-ouest"]
    },  
    {   
        "name": "canada",
        "parent": "amerique",
        "Children": ["canada-atlantique-nord"]
    },  
    {   
        "name": "france-atlantique-nord",
        "parent": "france",
        "Children": []
    },  
    {   
        "name": "france-mediterranee",
        "parent": "france",
        "Children": []
    },  
    {   
        "name": "espagne-atlantique-nord",
        "parent": "espagne",
        "Children": []
    },  
    {   
        "name": "espagne-mediterranee",
        "parent": "espagne",
        "Children": []
    },  
    {   
        "name": "usa-cote-est",
        "parent": "etats-unis",
        "Children": []
    },  
    {   
        "name": "usa-cote-ouest",
        "parent": "etats-unis",
        "Children": []
    },  
    {   
        "name": "canada-atlantique-nord",
        "parent": "canada",
        "Children": []
    }
]



const seeder = async () => {

    const collection = mongoose.connection.collection('especes')

    await collection.deleteMany({})

    await collection.insertMany(testDataTab)

    const zoneGeoCollection = mongoose.connection.collection('zonegeo')

    await zoneGeoCollection.deleteMany({})

    await zoneGeoCollection.insertMany(testZoneGeoData)
}

export { seeder, testDataTab, testZoneGeoData }
