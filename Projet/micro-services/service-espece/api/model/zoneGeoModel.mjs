"use strict"

export default class ZoneGeo {
    constructor(obj) {
        this.name = obj.name
        this.parent = obj.parent ?? null
        this.children = obj.children ?? []
    }

    toObj() {

        return {
            name : this.name,
            parent : this.parent,
            children : this.children
        }
    }
}