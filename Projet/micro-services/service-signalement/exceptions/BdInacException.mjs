class BdInacException extends Error {

    constructor(message){
        super(message)
        this.name = "BD Inaccessible Error"
    }

}