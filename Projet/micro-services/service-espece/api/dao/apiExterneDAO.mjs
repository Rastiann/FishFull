"use strict"
import mongoose from 'mongoose'
import { ApiInacException, IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'

const schemaEspece = new mongoose.Schema({
    speciesid : { type: Number,
        validate: {
            validator: (v) => v > 0,
            message: "id doit être un entier positif",
            require: true
        }
    },
    scientificName: { type: String },
    vernacularName: { type: String },
    phylum: { type: String },
    class: { type: String },
    order: { type: String },
    family: { type: String },
    genus: { type: String },
    species: { type: String },
    localisation: {
            latitude: {
                type: mongoose.Decimal128,
                validate: {
                    validator: (v) => {
                        const val = parseFloat(v.toString())
                        return val >= -90.0 && val <= 90.0
                    },
                    message: 'illegal argument',
                    require: true
                }
            },
            longitude: {
                type: mongoose.Decimal128,
                type: mongoose.Decimal128,
                validate: {
                    validator: (v) => {
                        const val = parseFloat(v.toString())
                        return val >= -90.0 && val <= 90.0
                    },
                    message: 'illegal argument',
                    require: true
                }
            }
        },
    zoneGeo: { type: [String] },
    date_year: { 
        
        type: Number,
        validate: {
            validator: (v) => {
                
                let year = new Date().getFullYear()

                return v >= 1900 && v <= year
            },
            message: "id doit être un entier positif",
            require: true
        }
    }
})

const schemaZoneGeo = new mongoose.Schema({
    name: { 
        type: String,
        validate: {
            validator: (v) => v.lenght > 0,
            message: "le nom ne peut pas être vide",
            require: true
        }
    },
    parent: { type: String },
    children: { type: [String],

        validate: {
            validator: (v) => !(v === undefined),
            message: "il doit y avoir un tableau, même s'il est vide",
            require: true
        }
    }
})

const Espece = mongoose.model('especes', schemaEspece)
const ZoneGeo = mongoose.model('zonegeo', schemaZoneGeo)


const apiExterneDAO = {

    updateZoneGeo: async () => {
        //TODO
    },

    updateNewPoisson: async () => {
        //TODO
    },

    getPoissonZone: async (latitude, longitude, contactAPI = Contact.contactAPI) => {
        
        if (latitude === undefined || longitude === undefined) {
            
            throw new BadFormatException("format invalide")
        }

        if (typeof(parseFloat(latitude)) === NaN || typeof(parseFloat(longitude)) === NaN) {
            
            throw new BadFormatException("format invalide")
        }

        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    
            throw new IllegalArgumentException("Illegal Argument Error")
        }

        let url = "http://api.geonames.org/oceanJSON?lat="+ latitude.toString() +"&lng="+ longitude.toString() +"&radius=1&username=nomi"
        let api = "http://api.geonames.org/"

        try {

            let res = await contactAPI(url, api)
            
            let name = res.ocean.name

            if (name === undefined) {
                throw new ApiInacException("PB API")
            }

            return name
        }
        catch(err) {

            if (err.name === "API Inaccessible") {

                throw new ApiInacException("PB API")
            }
            else if (err.name === "TypeError") {

                throw new ApiInacException("PB API")
            }
        }
    }
}

const Contact = {contactAPI: async(url, api) => {

    let timeout = 30000

    const reponse = await fetch(url/*, {
        timeout,
        headers: {
            "User-Agent" : "Mozilla/5.0 (X11; Linux x86_64; rv:149.0) Gecko/20100101 Firefox/149.0",
            "Accept" : 'application/json',
            "Origin" : api,
            "Referer" : api
        }
    }*/)

    if (!reponse.ok) {
        throw new ApiInacException("PB API");
    }

    const res = await reponse.json()

    return res
}}


export default apiExterneDAO
