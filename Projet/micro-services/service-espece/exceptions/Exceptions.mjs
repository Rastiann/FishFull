export class BadFormatException extends Error {
    constructor(message) {
        super(message)
        this.name = "Bad Format Error"
        this.statusCode = 400
    }
}

export class BdInacException extends Error {
    constructor(message = "") {
        super(message)
        this.name = "BD Inaccessible Error"
        this.statusCode = 500
    }
}

export class IllegalArgumentException extends Error {
    constructor(message) {
        super(message)
        this.name = "Illegal Argument Error"
        this.statusCode = 400
    }
}

export class NotFoundException extends Error {
    constructor(message) {
        super(message)
        this.name = "Not Found Error"
        this.statusCode = 404
    }
}

export class ZoneNotRegisteredException extends Error {
    constructor(message) {
        super(message)
        this.name = "Zone Not Registered Error"
        this.statusCode = 404
    }
}

export class ApiInacException extends Error {
    constructor(message) {
        super(message)
        this.name = "API Inaccessible"
        this.statusCode = 500
    }
}

export class NoRespApiException extends Error {
    constructor(message) {
        super(message)
        this.name = "No API Answer Error"
        this.statusCode = 500
    }
}