"use strict"

export default class Espece {

    static get TYPES() {
        return ["Lieu", "Cladistique", "Distance"]
    }

    constructor(obj) {
        this.speciesid = obj.speciesid
        this.scientificName = obj.scientificName
        this.vernacularName = obj.vernacularName
        this.phylum = obj.phylum
        this.class = obj.class
        this.order = obj.order
        this.family = obj.family
        this.genus = obj.genus
        this.species = obj.species
        this.coordonate = {
            decimalLatitude: parseFloat(obj.coordonate?.decimalLatitude.toString()),
            decimalLongitude: parseFloat(obj.coordonate?.decimalLongitude.toString())
        }
        this.zoneGeo = obj.zoneGeo ?? []
        this.date_year = obj.date_year
    }
}