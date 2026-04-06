/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/dao/signalementDAO.mjs"
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/DAO/addReport.test.mjs test/DAO/findAllReports.test.mjs test/DAO/removeAllReports.test.mjs test/DAO/removeReportById.test.mjs'
      
  },
  timeoutMS: 30000, 
  timeoutFactor: 2.5,
  coverageAnalysis: 'off',
  reporters: ['clear-text', 'progress', 'html'],
  htmlReporter: {
    fileName: 'reports/mutation/dao/mutation.html'
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  }
    
};