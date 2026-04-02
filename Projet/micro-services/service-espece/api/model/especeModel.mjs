"use strict"

export default class Espece {

    static get TYPES() {
        return ["Lieu", "Cladistique", "Distance"]
    }

    constructor(obj) {
        const toFloat = (val) => {
            const parsedFloat = parseFloat(val?.toString())
            if (isNaN(parsedFloat)){
                return null
            }
            return parsedFloat
        }

        this.speciesid = obj.speciesid
        this.scientificName = obj.scientificName
        this.vernacularName = obj.vernacularName
        this.phylum = obj.phylum
        this.class = obj.class
        this.order = obj.order
        this.family = obj.family
        this.genus = obj.genus
        this.species = obj.species
        this.zoneGeo = obj.zoneGeo ?? []
    }
}