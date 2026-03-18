"use strict"

export default class ZoneGeo {
    constructor(obj) {
        this.id = obj.id
        this.name = obj.name
        this.parent = obj.parent ?? null
        this.children = obj.children ?? []
    }
}