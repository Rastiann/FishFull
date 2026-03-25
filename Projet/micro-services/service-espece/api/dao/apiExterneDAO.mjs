"use strict"
import mongoose from 'mongoose'
import { IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'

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
    name: { type: String,

        validate: {
            validator: (v) => v.lenght > 0,
            message: "le nom ne peut pas être vide",
            require: true
        }
    },
    parent: { type: String },
    children: { type: [String],

        validate: {
            require: true
        }
    }
})

const Espece = mongoose.model('especes', schemaEspece)
const ZoneGeo = mongoose.model('zoneGeo', schemaZoneGeo)


const apiExterneDAO = {

    updateZoneGeo: async () => {
        //TODO
    },

    updateNewPoisson: async () => {
        //TODO
    },

    getPoissonZone: async (latitude, longitude) => {
        
        if (latitude === undefined || longitude === undefined) {
            
            throw new BadFormatException("format invalide")
        }

        let url = "http://api.geonames.org/oceanJSON?lat="+ latitude +".0&lng="+ longitude +".0&radius=1&username=nomi"

        let res = await fetch(url)

        return res
    }
}

export default apiExterneDAO
