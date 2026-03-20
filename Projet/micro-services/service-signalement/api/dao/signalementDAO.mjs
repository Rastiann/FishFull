"use strict"
import mongoose from 'mongoose'

const schemaSignalement = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    date: { type: Date },
    mail: { type: String }, // va falloir match avec un regex
    type: { type: String }, // Importer l'énumération correspondante
    description: { type: String }
})

const mongoSignalement = new mongoose.model('signalementCollection', schemaSignalement)


const signalementDAO = {

    addReport: async (mail, localisation, type, description) => {
        //TODO
    },

    findAllReports: async () => {
        //TODO
    },

    removeAllReports: async () => {
        //TODO()
    },

    removeReportById: async (id) => {
        //TODO()
    }
}

export default signalementDAO
