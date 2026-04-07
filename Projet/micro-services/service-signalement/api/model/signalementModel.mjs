"use strict"

export default class SignalementModel {

    static get TYPES() {
        return ["Pollution", "Autre", "Espèce Inhabituelle", "Concentration Inhabituelle"]
    }

    constructor(obj) {
        this.id = obj._id
        this.date = obj.date
        this.mail = obj.mail
        this.localisation = {
            latitude: parseFloat(obj.localisation.latitude?.toString()),
            longitude: parseFloat(obj.localisation.longitude?.toString())
        }
        this.type = obj.type
        this.description = obj.description
    }
}
