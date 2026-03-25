"use strict"
import mongoose from 'mongoose'
import { IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'
import EspeceModel from '../model/especeModel.mjs'
import ZoneGeoModel from '../model/zoneGeoModel.mjs'

const especeDAO = {

    findStatsByZone: async (zone, dates) => {
        //TODO
    },

    findZoneGeo: async () => {
        //TODO
    },

    findAllSpecies: async () => {
        //TODO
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
