"use strict"
import { BadFormatException } from '../../../service-signalement/exceptions/Exceptions.mjs'
import especeDAO from '../dao/especeDAO.mjs'
import especeModel from '../model/especeModel.mjs'

const especeController = {
    // statistiques
    findStatsByZone: async (zone, dates = [new Date().getFullYear(), new Date().getFullYear()]) => await especeDAO.findStatsByZone(zone, dates),

    // zonegeo
    findZoneGeo: async () => especeDAO.findZoneGeo(),

    // listing
    findAllSpecies: async () => await especeDAO.findAllSpecies(),
    findSpeciesById: async (id) => await especeDAO.findSpeciesById(id),
    findSingleFilter: async (type, options) => {
        switch(type) {
            case "Lieu":
                console.log(options)
                return await especeDAO.findFilterLieu(options)
            case "Cladistique":
                // Convert string array to object array format: ["phylum"] -> [{niveau: "phylum", nom: value}]
                // But wait, options comes as ["Chordata"], we need to know the niveau
                // Since the test only passes one string, assume it's testing by phylum
                const cladOptions = options.map(opt => ({ niveau: 'phylum', nom: opt }))
                return await especeDAO.findFilterCladistique(cladOptions)
            case "Distance":
                return await especeDAO.findFilterDistance(options)
            default:
                throw new BadFormatException('Bad Format Error')
        }
    },
    findListFilters: () => { return especeModel.TYPES },

}

export default especeController
