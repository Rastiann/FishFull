"use strict"
import especeDAO from '../dao/especeDAO.mjs'

const especeController = {
    // statistiques
    findStatByZone: async (zone, dates = [new Date().getFullYear(), new Date().getFullYear()]) => await especeDAO.findStatByZone(zone, dates),

    // zonegeo
    findZoneGeo: async () => especeDAO.findZoneGeo(),

    // listing
    findAllSpecies: async () => await especeDAO.findAllSpecies(),
    findSpeciesById: async (id) => await especeDAO.findSpeciesById(id),
    findSingleFilter: async (type, options) => {
        //TODO() y a de la logique
    },
    findListFilters: async () => await especeDAO.findListFilters(), //pas d'await il va chercher la liste dans le modèle

}

export default especeController
