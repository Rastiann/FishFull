/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/dao/apiExterneDAO.mjs",
    "api/dao/especeDAO.mjs"
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/DAO/findAllSpecies.test.mjs test/DAO/findFilterCladistique.test.mjs test/DAO/findFilterDistance.test.mjs test/DAO/findFilterLieu.test.mjs test/DAO/findSpeciesById.test.mjs test/DAO/findStatsByZone.test.mjs test/DAO/findZoneGeo.test.mjs test/API_DAO/getPoissonZone.test.mjs test/API_DAO/updateNewPoisson.test.mjs test/API_DAO/updateNewZoneGeo.test.mjs' 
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