"use strict"

// cadeau damien vérifie bien les types puis ajoute les validators 
const schemaEspece = new mongoose.Schema({
    speciesid : { type: Number,
        validate: {
            validator: (v) => v > 0,
            message: "id doit être un entier positif"
        }
    },
    scientificName: { type: String },
    vernacularName: { type: String },
    phylum: { type: String },
    class: { type: String },
    order: { type: String },
    family: { type: String },
    genus: { type: String },
    species: { type: String },
    localisation: {
            latitude: {
                type: mongoose.Decimal128,
            },
            longitude: {
                type: mongoose.Decimal128,
            }
        },
    zoneGeo: { type: [String] },
    date_year: { type: Number }
})

const Espece = mongoose.model('especes', schemaEspece)

const apiExterneDAO = {

    updateZoneGeo: async () => {
        //TODO
    },

    updateNewPoisson: async () => {
        //TODO
    },

    getPoissonZone: async (latitude, longitude) => {
        //TODO
    }
}

export default apiExterneDAO
