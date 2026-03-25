"use strict"
import mongoose from 'mongoose'
import { IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'
import SignalementModel from '../model/signalementModel.mjs'


// jsuis pas sur de quoi est required on non...
const schemaSignalement = new mongoose.Schema({
    date: { type: Date },
    mail: {
        type: String,
        validate: {
            validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
            message: "email invalide"
        }
    },
    localisation: {
        latitude: {
            type: mongoose.Decimal128,
            validate: {
                validator: (v) => {
                    const val = parseFloat(v.toString())
                    return val >= -90.0 && val <= 90.0
                },
                message: 'La latitude doit être >= -90 et <= 90',
                require: true
            }
        },
        longitude: {
            type: mongoose.Decimal128,
            validate: {
                validator: (v) => {
                    const val = parseFloat(v.toString())
                    return val >= -180.0 && val <= 180.0
                },
                message: 'La longitude doit être >= -180 et <= 180',
                require: true
            }
        }
    },
    type: {
        type: String,
        enum: ['Pollution', 'température', 'uhjhj']
    },
    description: { 
        type: String, 
        validate: {
            validator: (v) => {
                return !(v === undefined)
            },
            message: 'La longitude doit être >= -180 et <= 180',
            require: true
        }
    }
})

const Signalement = mongoose.model('signalements', schemaSignalement)

const signalementDAO = {
    addReport: async (mail, localisation, type, description) => {

        if (mail === undefined || localisation === undefined || type === undefined || description === undefined) {

            throw new BadFormatException("données invalides")
        }

        if (localisation.latitude === undefined || localisation.longitude === undefined) {

            throw new BadFormatException("données invalides")
        }

        try {
            const signalementDoc = new Signalement({
                date: Date.now(),
                mail: mail,
                localisation: localisation,
                type: type,
                description: description
            })
            const resp = await signalementDoc.save()
            return new SignalementModel(resp)
        } catch (e) {
            if (e.name === 'ValidationError') {
                const first = Object.values(e.errors)[0]

                if (first.kind === "user defined" && first.path.includes('localisation')) {
                    throw new IllegalArgumentException(first.message)
                }

                // first.message ici c'est le nom du type attendue
                throw new BadFormatException(first.message)
            }

            if (e.name === "MongoNetworkError" || e.name === "MongoServerSelectionError" || e.name === "MongoNotConnectedError") {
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
            if (e.name === "MongoNetworkError" || e.name === "MongoServerSelectionError" || e.name === "MongoNotConnectedError") {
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
            if (e.name === "MongoNetworkError" || e.name === "MongoServerSelectionError" || e.name === "MongoNotConnectedError") {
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
            return result.deletedCount === 1
        } catch (e) {
            if (e.name === "MongoNetworkError" || e.name === "MongoServerSelectionError" || e.name === "MongoNotConnectedError") {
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
