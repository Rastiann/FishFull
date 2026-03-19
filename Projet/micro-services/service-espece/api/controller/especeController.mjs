"use strict"
import especeDAO from '../dao/especeDAO.mjs'

const especeController = {
    // statistiques
    findStatByZone: async (zone, dates = [2026, 2026]) => await null,
    findZoneGeo: async () => await null,

    // listing
    findAllSpecies: async (zone, dates = [2026, 2026]) => await null,
    findSpeciesById: async (id) => await null,
    findSingleFilter: async (type, options) => await null,
    findListFilters: async (login) => await null,

}
export default especeController
