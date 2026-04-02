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

        if (obj.localisation != undefined) {
            this.localisation = {
                latitude: toFloat(obj.localisation.latitude),
                longitude: toFloat(obj.localisation.longitude)
            }
        } else if (obj.coordonate != undefined) {
            this.localisation = {
                latitude: toFloat(obj.coordonate.decimalLatitude),
                longitude: toFloat(obj.coordonate.decimalLongitude)
            }
        } else {
            this.localisation = {
                latitude: toFloat(obj.decimalLatitude),
                longitude: toFloat(obj.decimalLongitude)
            }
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
        this.date_year = obj.date_year
    }
}