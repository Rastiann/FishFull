"use strict"
import especeDAO from '../dao/especeDAO.mjs'

const especeController = {
    // statistiques
    findStatByZone: async (zone, dates = [2026, 2026]) => await especeDAO.findStatByZone(zone, dates),
    findZoneGeo: async () => especeDAO.findZoneGeo(),

    // listing
    findAllSpecies: async (zone, dates = [2026, 2026]) => await especeDAO.findAllSpecies(zone, dates),
    findSpeciesById: async (id) => await especeDAO.findSpeciesById(id),
    findSingleFilter: async (type, options) => {
        //TODO() y a de la logique
    },
    findListFilters: async () => await especeDAO.findListFilters(),

}

export default especeController
