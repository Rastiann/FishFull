"use strict"

export default class SignalementModel {
    constructor(obj) {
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
