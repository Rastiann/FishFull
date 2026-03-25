"use strict"
import signalementDAO from '../dao/signalementDAO.mjs'
import signalementModel from '../model/signalementModel.mjs'

const signalementController = {
    addReport: async (mail, localisation, type, description) => await signalementDAO.addReport(mail, localisation, type, description),
    findAllReportTypes: () => signalementModel.TYPES,
    findAllReports: async () => await signalementDAO.findAllReports(),
    removeAllReports: async () => await signalementDAO.removeAllReports(),
    removeReportById: async (id) => await signalementDAO.removeReportById(id)
}

export default signalementController
