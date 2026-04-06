/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/controller/signalementController.mjs"
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Controller/addReport.test.mjs test/Controller/findAllReports.test.mjs test/Controller/removeAllReports.test.mjs test/Controller/removeReportBy.test.mjs' 
  },
  timeoutMS: 30000, 
  timeoutFactor: 2.5,
  coverageAnalysis: 'off',
  reporters: ['clear-text', 'progress', 'html'],
  htmlReporter: {
    fileName: 'reports/mutation/controller/mutation.html'
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  }
    
};