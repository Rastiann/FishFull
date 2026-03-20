"use strict"
import mongoose from 'mongoose'

const schemaSignalement = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    mail: { type: String },
    localisation: {
        latitude: { type: Number },
        longitude: { type: Number }
    },
    type: { type: String },
    description: { type: String }
})

const Signalement = mongoose.model('signalements', schemaSignalement)

const signalementDAO = {
    addReport: async (mail, localisation, type, description) => {

    },

    findAllReports: async () => {
        console.log("passer dans le dao")
        return await Signalement.find()
    },

    removeAllReports: async () => {
    },

    removeReportById: async (id) => {
    }
}

export default signalementDAO