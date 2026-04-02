"use strict"
import mongoose from 'mongoose'
import { NotFoundException, ZoneNotRegisteredException, IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'
import EspeceModel from '../model/especeModel.mjs'
import ZoneGeoModel from '../model/zoneGeoModel.mjs'

const especes = mongoose.connection.collection('especes')

const checkDbConnection = () => {
    if (mongoose.connection.readyState !== 1) {
        throw new BdInacException("BD Inaccessible Error")
    }
}

const especeDAO = {

    findStatsByZone: async (zone, dates) => {
        checkDbConnection()
        
        
        dates = dates.filter((date) => date !== null && date !== undefined)

        if (
            !Array.isArray(dates) ||
            !dates.every(d => Number.isInteger(Number(d))) ||
            typeof zone !== 'string'
        ) {
            throw new BadFormatException("format invalide")
        }

        if (dates.length > 2) {
            throw new IllegalArgumentException("illegal argument")
        }

        dates.forEach(date => {
            if (date < 1900 || date > new Date().getFullYear()) {
                throw new IllegalArgumentException("illegal argument")
            }
        })

        const resp = await especes.findOne({ zoneGeo: zone })
        if (!resp) {
            throw new ZoneNotRegisteredException('zone introuvable')
        }

        try {
            let result
            if (dates.length == 2) {
                result = await especes.find({ zoneGeo: zone, date_year: { $gte: dates[0], $lte: dates[1] } }).toArray()
            } else if (dates.length == 1) {
                result = await especes.find({ zoneGeo: zone, date_year: dates[0] }).toArray()
            } else {
                result = await especes.find({ zoneGeo: zone, date_year: new Date().getFullYear() }).toArray()
            }
            return result
                .sort((a, b) => a.scientificName.localeCompare(b.scientificName))
                .map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }


    },

    findZoneGeo: async () => {
        checkDbConnection()
        const zoneGeo = mongoose.connection.collection('zonegeo')

        try {
            const zones = await zoneGeo.find({}).toArray()
            return zones.map(zone => new ZoneGeoModel(zone))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }

    },

    findAllSpecies: async () => {
        checkDbConnection()

        const especes = mongoose.connection.collection('especes')

        try {
            const allIndividus = await especes.find({}).toArray()

            // Grouper par species et agréger les zones
            const grouped = {}
            allIndividus.forEach(individu => {
                if (!grouped[individu.species]) {
                    grouped[individu.species] = {
                        ...individu,
                        zoneGeo: []
                    }
                }
                // Ajouter les zones non dupliquées
                individu.zoneGeo.forEach(zone => {
                    if (!grouped[individu.species].zoneGeo.includes(zone)) {
                        grouped[individu.species].zoneGeo.push(zone)
                    }
                })
            })

            return Object.values(grouped)
                .sort((a, b) => a.scientificName.localeCompare(b.scientificName))
                .map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    findSpeciesById: async (id) => {
        checkDbConnection()
        if (!Number.isInteger(Number(id))) {
            throw new BadFormatException("format invalide")
        }

        if (Number(id) <= 0) {
            throw new IllegalArgumentException("illegal argument")
        }

        try {
            const individuals = await especes.find({ speciesid: Number(id) }).toArray()
            if (individuals.length === 0) {
                throw new NotFoundException("id not found")
            }

            // Grouper les zones de tous les individus de cette espèce
            let grouped = { ...individuals[0], zoneGeo: [] }
            const zones = new Set()
            individuals.forEach(ind => {
                ind.zoneGeo.forEach(zone => zones.add(zone))
            })
            grouped.zoneGeo = Array.from(zones)

            return new EspeceModel(grouped)
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    findFilterLieu: async (options) => {
        checkDbConnection()

        if (!options) {
            throw new BadFormatException("format invalide")
        }

        if (!Array.isArray(options)) {
            throw new BadFormatException("format invalide")
        }

        if (options.length === 0) {
            throw new IllegalArgumentException("illegal argument")
        }

        if (!options.every(zone => typeof zone === 'string')) {
            throw new BadFormatException("format invalide")
        }

        // Check if all options are valid zones
        const zoneGeo = mongoose.connection.collection('zonegeo')
        const validZones = await zoneGeo.find({}).toArray()
        const validZoneNames = validZones.map(z => z.name)
        if (!options.every(zone => validZoneNames.includes(zone))) {
            throw new BadFormatException("format invalide")
        }

        try {
            const allIndividus = await especes.find({}).toArray()

            // Filtrer les espèces dont la zoneGeo intersecte avec les options
            const filtered = allIndividus.filter(esp =>
                esp.zoneGeo.some(zone => options.includes(zone))
            )

            // Grouper par species et agréger les zones
            const grouped = {}
            filtered.forEach(individu => {
                if (!grouped[individu.species]) {
                    grouped[individu.species] = {
                        ...individu,
                        zoneGeo: []
                    }
                }
                individu.zoneGeo.forEach(zone => {
                    if (!grouped[individu.species].zoneGeo.includes(zone)) {
                        grouped[individu.species].zoneGeo.push(zone)
                    }
                })
            })

            return Object.values(grouped)
                .sort((a, b) => a.scientificName.localeCompare(b.scientificName))
                .map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    findFilterCladistique: async (options) => {
        checkDbConnection()
        if (!options) {
            throw new BadFormatException("format invalide")
        }

        if (!Array.isArray(options)) {
            throw new BadFormatException("format invalide")
        }

        if (options.length === 0) {
            throw new IllegalArgumentException("illegal argument")
        }

        

        const validNiveaux = ['phylum', 'class', 'order', 'family', 'genus', 'species']
        if (!options.every(opt => opt && typeof opt === 'object' && opt.niveau && opt.nom && validNiveaux.includes(opt.niveau))) {
            throw new BadFormatException("format invalide")
        }

       

        try {
            const allIndividus = await especes.find({}).toArray()

            // Validate that the nom values actually exist in the database
            for (const opt of options) {
                const exists = allIndividus.some(esp => esp[opt.niveau] === opt.nom)
                if (!exists) {
                    throw new BadFormatException("format invalide")
                }
            }

            // Filtrer selon les critères cladistiques
            // Un individu est inclus s'il correspond à au moins un des critères
            const filtered = allIndividus.filter(esp =>
                options.some(opt => esp[opt.niveau] === opt.nom)
            )

            // Grouper par species et agréger les zones
            const grouped = {}
            filtered.forEach(individu => {
                if (!grouped[individu.species]) {
                    grouped[individu.species] = {
                        ...individu,
                        zoneGeo: []
                    }
                }
                individu.zoneGeo.forEach(zone => {
                    if (!grouped[individu.species].zoneGeo.includes(zone)) {
                        grouped[individu.species].zoneGeo.push(zone)
                    }
                })
            })

            return Object.values(grouped)
                .sort((a, b) => a.scientificName.localeCompare(b.scientificName))
                .map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    findFilterDistance: async (options) => {
        checkDbConnection()
        if (!options) {
            throw new BadFormatException("format invalide")
        }

        if (
            !Array.isArray(options)        ) {
            throw new BadFormatException("format invalide");
        }

        const lat = parseFloat(options[0])
        const lon = parseFloat(options[1])
        const dist = options[2]

        if (isNaN(lat)||isNaN(lon)||!Number.isInteger(dist)) {
            
            throw new BadFormatException("format invalide");
        }

        // Vérifier les plages valides
        if (dist <= 0) {
            throw new IllegalArgumentException("illegal argument")
        }

        if (lat < -90 || lat > 90) {
            throw new IllegalArgumentException("illegal argument")
        }

        if (lon < -180 || lon > 180) {
            throw new IllegalArgumentException("illegal argument")
        }

        try {
            // Calcul de distance Haversine (en km)
            const haversine = (lat1, lon1, lat2, lon2) => {
                const R = 6371 // Rayon de la Terre en km
                const dLat = (lat2 - lat1) * Math.PI / 180
                const dLon = (lon2 - lon1) * Math.PI / 180
                const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                    Math.sin(dLon / 2) * Math.sin(dLon / 2)
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
                return R * c
            }

            // Requête directe sur la collection avec filtrage par distance
            const allIndividus = await especes.find({}).toArray()

            const filtered = allIndividus.filter(espece => {
                const dist_calc = haversine(
                    lat, lon,
                    espece.coordonate.decimalLatitude,
                    espece.coordonate.decimalLongitude
                )
                return dist_calc <= dist
            })

            // Grouper par species et agréger les zones
            const grouped = {}
            filtered.forEach(individu => {
                if (!grouped[individu.species]) {
                    grouped[individu.species] = {
                        ...individu,
                        zoneGeo: []
                    }
                }
                individu.zoneGeo.forEach(zone => {
                    if (!grouped[individu.species].zoneGeo.includes(zone)) {
                        grouped[individu.species].zoneGeo.push(zone)
                    }
                })
            })

            return Object.values(grouped)
                .sort((a, b) => a.scientificName.localeCompare(b.scientificName))
                .map(espece => new EspeceModel(espece))
        } catch (e) {
            if (e.name === "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            
            throw e
        }
    }
}

export default especeDAO
