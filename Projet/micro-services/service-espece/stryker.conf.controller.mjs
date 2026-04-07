/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/controller/especeController.mjs",
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Controller/findAllSpecies.test.mjs test/Controller/findListFilters.test.mjs test/Controller/findSingleFilter.test.mjs test/Controller/findSpeciesById.test.mjs test/Controller/findStatsByZone.test.mjs test/Controller/findZoneGeo.test.mjs' 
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