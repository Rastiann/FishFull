"use strict"
import signalementDAO from '../dao/signalementDAO.mjs'

const signalementController = {
    addReport: async (mail, localisation, type, description) => await signalementDAO.addReport(mail, localisation, type, description),
    findAllReportTypes: async () => await {nigger: "123nigger"},
    findAllReports: async () => await signalementDAO.findAllReports(),
    removeAllReports: async () => await signalementDAO.removeAllReports(),
    removeReportById: async (id) => await signalementDAO.removeReportById(id)
}

export default signalementController
