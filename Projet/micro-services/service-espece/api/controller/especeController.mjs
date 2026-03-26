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
                await especeDAO.findFilterLieu(options)
                return
            case "Cladistique":
                await especeDAO.findFilterCladistique(options)
                return
            case "Distance":
                await especeDAO.findFilterDistance(options)
                return
            default:
                throw new BadFormatException('Format Invalide')
        }
    },
    findListFilters: () => { return especeModel.TYPES },

}

export default especeController
