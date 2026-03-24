"use strict"
import mongoose from 'mongoose'
import { IllegalArgumentException, BadFormatException, NotFoundException, BdInacException } from '../../exceptions/Exceptions.mjs'
import SignalementModel from '../model/signalementModel.mjs'

// jsuis pas sur de quoi est required on non...
const schemaSignalement = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    mail: {
        type: String,
        validate: {
            validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
            message: "email invalide"
        }
    },
    localisation: {
        latitude: {
            type: Number,
            min: [-90, 'La latitude doit être >= -90'],
            max: [90, 'La latitude doit être <= 90']
        },
        longitude: {
            type: Number,
            min: [-180, 'La longitude doit être >= -180'],
            max: [180, 'La longitude doit être <= 180']
        }
    },
    type: {
        type: String
        //enum : ['Pollution', 'température'...] C'est pour tout les types
    },
    description: { type: String }
})

const Signalement = mongoose.model('signalements', schemaSignalement)

const signalementDAO = {
    addReport: async (mail, localisation, type, description) => {
        try {
            const signalementDoc = new Signalement({
                mail: mail,
                localisation: localisation,
                type: type,
                description: description
            })
            await signalementDoc.save()
            return new SignalementModel(signalementDoc)
        } catch (e) {
            if (e.name == 'ValidationError') {
                const first = Object.values(e.errors)[0]

                if (first.kind == "min" || first.kind == "max") {
                    throw new IllegalArgumentException(first.message)
                }

                // first.message ici c'est le nom du type attendue
                throw new BadFormatException(first.message)
            }

            if (e.name == "MongoNetworkError" || e.name == "MongoServerSelectionError") {
                throw new BdInacException('Bd inaccessible')
            }
            throw e
        }
    },

    findAllReports: async () => {
        try {
            const reports = await Signalement.find()
            return reports.map(report => new SignalementModel(report))
        } catch (e) {
            if (e.name == "MongoNetworkError" || e.name == "MongoServerSelectionError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    removeAllReports: async () => {
        try {
            await Signalement.deleteMany({})
            return true
        } catch (e) {
            if (e.name == "MongoNetworkError" || e.name == "MongoServerSelectionError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    },

    removeReportById: async (id) => {

        if (!Number.isInteger(Number(id))) {
            throw new BadFormatException("l'id doit être un Number")
        }

        if (Number(id) <= 0) {
            throw new IllegalArgumentException("l'id doit être > 0")
        }

        try {
            const result = await Signalement.deleteOne({ _id: id })
            if (result.deletedCount == 0) {
                throw new NotFoundException("id not found")
            }
            return true
        } catch (e) {
            if (e.name == "MongoNetworkError" || e.name == "MongoServerSelectionError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }
    }
}

export default signalementDAO



// L'objet error :

// {
//     "name": "ValidationError",
//     "message": "signalements validation failed: localisation.latitude: Latitude doit être >= -90",
//     "errors": {
//         "localisation.latitude": {
//             "name": "ValidatorError",
//             "message": "Latitude doit être >= -90",
//             "kind": "min",
//             "value": -200,
//             "path": "localisation.latitude",
//             "properties": {
//                 "min": -90,
//                 "message": "Latitude doit être >= -90",
//                 "type": "min",
//                 "path": "localisation.latitude",
//                 "value": -200
//             }
//         }
//     }
// }