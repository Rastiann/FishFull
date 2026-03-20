class BadFormatException extends Error{

    constructor(message){
        super(message)
        this.name = "Bad Format Error"
    }

}