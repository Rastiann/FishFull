/**
 * @type {import('@stryker-mutator/api/core').PartialStrykerOptions}
 */
export default {
  mutate: [
    "api/route/especeRoute.mjs",
    "api/route/statistiqueRoute.mjs",
    "api/route/zonegeoRoute.mjs",
  ],

  testRunner: "command",
  commandRunner: {
    command:
      'node --test test/Route/listing_filter_type_options.test.mjs test/Route/listing_species_id.test.mjs test/Route/listing_species_listfilter.test.mjs test/Route/listing_species.test.mjs test/Route/listing_statistique_zone_dates.test.mjs test/Route/listing_zonegeo.test.mjs' 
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