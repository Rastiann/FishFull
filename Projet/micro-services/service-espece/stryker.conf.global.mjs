/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/controller/especeController.mjs",
    "api/dao/apiExterneDAO.mjs",
    "api/dao/especeDAO.mjs",
    "api/route/especeRoute.mjs",
    "api/route/statistiqueRoute.mjs",
    "api/route/zonegeoRoute.mjs"
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Controller/findAllSpecies.test.mjs test/Controller/findListFilters.test.mjs test/Controller/findSingleFilter.test.mjs test/Controller/findSpeciesById.test.mjs test/Controller/findStatsByZone.test.mjs test/Controller/findZoneGeo.test.mjs  test/DAO/findAllSpecies.test.mjs test/DAO/findFilterCladistique.test.mjs test/DAO/findFilterDistance.test.mjs test/DAO/findFilterLieu.test.mjs test/DAO/findSpeciesById.test.mjs test/DAO/findStatsByZone.test.mjs test/DAO/findZoneGeo.test.mjs test/API_DAO/getPoissonZone.test.mjs test/API_DAO/updateNewPoisson.test.mjs test/API_DAO/updateNewZoneGeo.test.mjs test/Route/listing_filter_type_options.test.mjs test/Route/listing_species_id.test.mjs test/Route/listing_species_listfilter.test.mjs test/Route/listing_species.test.mjs test/Route/listing_statistique_zone_dates.test.mjs test/Route/listing_zonegeo.test.mjs' 
  },
  concurrency: 3,
  timeoutMS: 10000, 
  timeoutFactor: 1.5,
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