"use strict"

export default class Espece {

    static get TYPES() {
        return ["Lieu", "Cladistique", "Distance"]
    }

    constructor(obj) {

        if (obj.localisation != undefined) {
            this.localisation = {
                latitude : parseFloat(obj.localisation.latitude?.toString()),
                longitude : parseFloat(obj.localisation.longitude?.toString())
            }
        }
        else {
            this.localisation = {
                
                latitude : parseFloat(obj.decimalLatitude?.toString()),
                longitude : parseFloat(obj.decimalLongitude?.toString())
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