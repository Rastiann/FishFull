"use strict"
import mongoose from 'mongoose'
import { ZoneNotRegisteredException, IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'
import EspeceModel from '../model/especeModel.mjs'
import ZoneGeoModel from '../model/zoneGeoModel.mjs'

const collection = mongoose.connection.collection('especes')

const especeDAO = {

    findStatsByZone: async (zone, dates) => {

        if (
            !Array.isArray(dates) ||
            !dates.every(d => Number.isInteger(d)) ||
            typeof zone !== String
        ) {
            throw new BadFormatException("format invalide")
        }

        dates.forEach(date => {
            if (date < 1900 || date > new Date().getFullYear()) {
                throw IllegalArgumentException("illegal argument")
            }
        })

        const resp = collection.findOne({ zoneGeo: zone })
        if (!resp) {
            throw new ZoneNotRegisteredException('zone introuvable')
        }

        try {
            let especes
            if (dates.length == 2) {
                especes = collection.find({ zoneGeo: zone, date_year: { $gte: dates[0], $lte: dates[1] } })
            } else if (dates.length == 1) {
                especes = collection.find({ zoneGeo: zone, date_year: dates[0] })
            } else {
                especes = collection.find({ zoneGeo: zone, date_year: Date().getFullYear() })
            }
            return especes.map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }


    },

    findZoneGeo: async () => {
        const zoneGeo = mongoose.connection.collection('zonegeo')

        try {
            const zones = zoneGeo.find({})
            return zones.map(zone => new ZoneGeoModel(zone))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }

    },

    findAllSpecies: async () => {
        
        const especes = mongoose.connection.collection('especes') 
        
        try {
            const species = especes.find({})
            return species.map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    findSpeciesById: async (id) => {
        //TODO
    },

    findFilterLieu: async (options) => {
        //TODO
    },

    findFilterCladistique: async (options) => {
        //TODO
    },

    findFilterDistance: async (options) => {
        //TODO
    }
}

export default especeDAO
