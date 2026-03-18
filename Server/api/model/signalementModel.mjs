"use strict"

export default class Signalement {
    constructor(obj) {
        this.id = obj.id
        this.date = obj.date
        this.mail = obj.mail
        this.localisation = {
            latitude: obj.localisation?.latitude,
            longitude: obj.localisation?.longitude
        }
        this.type = obj.type
        this.description = obj.description
    }
}