/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/controller/signalementController.mjs",
    "api/dao/signalementDAO.mjs",
    "api/route/route.mjs"

  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Controller/addReport.test.mjs test/Controller/findAllReports.test.mjs test/Controller/removeAllReports.test.mjs test/Controller/removeReportBy.test.mjs test/DAO/addReport.test.mjs test/DAO/findAllReports.test.mjs test/DAO/removeAllReports.test.mjs test/DAO/removeReportById.test.mjs test/Route/addSignalement.test.mjs test/Route/deleteSignalementId.test.mjs test/Route/deleteSignalements.test.mjs test/Route/listingSignalementsPassword.test.mjs test/Route/signalementsType.test.mjs'  
  },
  timeoutMS: 30000, 
  timeoutFactor: 2.5,
  coverageAnalysis: 'off',
  reporters: ['clear-text', 'progress', 'html'],
  htmlReporter: {
    fileName: 'reports/mutation/global/mutation.html'
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  }
    
};