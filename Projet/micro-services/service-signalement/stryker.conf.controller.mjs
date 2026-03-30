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
      'node --test test/Controller/addReport.test.mjs test/Controller/findAllReports.test.mjs test/Controller/removeAllReports.test.mjs test/Controller/removeReportById.test.mjs' 
  },
  coverageAnalysis: 'off',
  reporters: ['clear-text', 'progress', 'html'],
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  }
    
};