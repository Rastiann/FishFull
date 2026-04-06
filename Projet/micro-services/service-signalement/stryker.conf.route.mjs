/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/route/route.mjs"
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Route/addSignalement.test.mjs test/Route/deleteSignalementId.test.mjs test/Route/deleteSignalements.test.mjs test/Route/listingSignalementsPassword.test.mjs test/Route/signalementsType.test.mjs'
      
  },
  timeoutMS: 30000, 
  timeoutFactor: 2.5,
  coverageAnalysis: 'off',
  reporters: ['clear-text', 'progress', 'html'],
  htmlReporter: {
    fileName: 'reports/mutation/route/mutation.html'
  },
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  }
    
};