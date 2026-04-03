"use strict"
import mongoose from 'mongoose'
import { NoRespApiException, ApiInacException, IllegalArgumentException, BadFormatException, BdInacException } from '../../exceptions/Exceptions.mjs'
import ZoneGeoModel from "../model/zoneGeoModel.mjs"
import OccurenceModel from "../model/occurenceModel.mjs"
import Undici, { ProxyAgent, fetch } from 'undici'
import { response } from 'express'

const schemaEspece = new mongoose.Schema({
    speciesid : { type: Number,
        validate: {
            validator: (v) => v > 0,
            message: "id doit être un entier positif",
            require: true
        }
    },
    scientificName: { type: String },
    vernacularName: { type: String },
    phylum: { type: String },
    class: { type: String },
    order: { type: String },
    family: { type: String },
    genus: { type: String },
    species: { type: String },
    localisation: {
        latitude: {
            type: mongoose.Decimal128,
            validate: {
                validator: (v) => {
                    const val = parseFloat(v.toString())
                    return val >= -90.0 && val <= 90.0
                },
                message: 'illegal argument',
                require: true
            }
        },
        longitude: {
            type: mongoose.Decimal128,
            validate: {
                validator: (v) => {
                    const val = parseFloat(v.toString())
                    return val >= -180.0 && val <= 180.0
                },
                message: 'illegal argument',
                require: true
            }
        }
    },
    zoneGeo: { type: [String] },
    date_year: { 
        
        type: Number,
        validate: {
            validator: (v) => {
                
                let year = new Date().getFullYear()

                return v >= 1900 && v <= year
            },
            message: "id doit être un entier positif",
            require: true
        }
    }
})

const schemaZoneGeo = new mongoose.Schema({
    name: { type: String },
    parent: { type: String },
    children: { type: [String],

        validate: {
            validator: (v) => !(v === undefined),
            message: "il doit y avoir un tableau, même s'il est vide",
            require: true
        }
    }
})

const Espece = mongoose.model('especes', schemaEspece)
const ZoneGeo = mongoose.model('zonegeo', schemaZoneGeo)



const proxy = process.env.https_proxy || process.env.HTTPS_PROXY || process.env.http_proxy
const dispatcher = proxy ? new ProxyAgent(proxy) : undefined

const checkDbConnection = () => {
    if (mongoose.connection.readyState !== 1) {
        throw new BdInacException("BD Inaccessible Error")
    }
}

const apiExterneDAO = {

    date : "2020-01-01",

    updateNewZoneGeo: async (contactAPI = Contact.contactAPI) => {

        //
        //permet de tester si la BD est connectée
        //

        checkDbConnection()

        let BDZones = []

        //récupération des zones de la BD
        try {
            BDZones = (await ZoneGeo.find()).map(elem => new ZoneGeoModel(elem))
        } catch (e) {
            if (e.name == "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }

        //
        //données du fetch
        //

        let baseUrl = ["https://marineregions.org/rest/getGazetteerRelationsByMRGID.json/", "/?direction=lower&type=partof"]

        //
        //récupération des zones valide à ajouter à la BD
        //

        let zoneTypes = ["IHO Sea Area", "General Sea Area", "Sea", "Ocean"]

        let i =0

        //liste des zone à enregistrer
        let zones = [new ZoneGeoModel({name : "OceanWorld"})]
        //file d'attente
        let attente = [{name : "OceanWorld", id : 1901}]

        while (attente.length > 0) {

            console.log(i)
            i++

            try {
                //récupère le prémier élément de la file d'attente
                let next = attente.shift()

                console.log(next)

                let url = baseUrl[0] + next.id + baseUrl[1]

                let reponse = await contactAPI(url)

                if (!reponse.ok) {

                    //console.log(response.json)
                    console.log(response)

                    if (response.body != "[]") {

                        throw new ApiInacException("PB API");
                    }
                    else {

                        throw new Error()
                    }
                    
                }
                
                let res = []

                try {
                    res = await reponse.json()
                }catch(err) {

                    console.log("gggggggggggggg")

                    throw new ApiInacException("PB API")
                }

                res.forEach(elem => {
                    
                    let obj = {name : elem.preferredGazetteerName, id : elem.MRGID}

                    //si est zone du bon type et pas déjà dans le file d'atente
                    if (zoneTypes.includes(elem.placeType) && !(attente.includes(obj))) {                        

                        //ajout à la file d'attente
                        attente.push(obj)

                        //ajout dans la liste des zones
                        zones.push(new ZoneGeoModel({
                            name : elem.preferredGazetteerName,
                            parent : next.name
                        }))

                        //ajout en tant qu'enfant de next.name (son parent)
                        zones.forEach(elem2 => {

                            if (elem2.name == next.name) {

                                //console.log(elem.preferredGazetteerName)

                                elem2.children.push(elem.preferredGazetteerName)
                            }
                        })
                    }
                })
            }
            catch(err) {
                
                //en ca de PB API
                if (err.name === "API Inaccessible") {

                    throw new ApiInacException("PB API")
                }
                
                /*else, pass to the next zone*/
            }
        }

        //
        //Remplissage de la BD avec les zones qui n'y sont pas déjà
        //

        //voir BDZones plus haut

        let zonesToAdd = []
        let parentToUpdate = []
        let zonesParentee = [] //evite les doublons de MAJ des parrent

        //garde uniquement les zones non présente dans la BD
        zones.forEach(elem => {

            let verif = true

            for (let i=0; i<BDZones.length; i++) {

                if (elem.name == BDZones[i].name) {

                    verif = false
                    break
                }
            }

            if (verif) {

                zonesToAdd.push(elem.toObj())

                //évide de maj les zone ajouté qui sont donc déjà maj
                if (!(zonesParentee.includes(elem.parent))) {

                    zonesParentee.push(elem.parent)
                    parentToUpdate.push([elem.parent, elem.name])
                }
            }
        })

        //permet de mettre à jour les parent des zones ajoutées
        try {

            for (let i=0; i < parentToUpdate.length; i++) {

                let elem = parentToUpdate[i]
                await ZoneGeo.updateOne({name:elem[0]}, {$push: {children : elem[1]}})
            }

        }catch (e) {
            if (e.name == "MongoNotConnectedError") {
                throw new BdInacException('BD inaccessible')
            }
            throw e
        }

        if (zonesToAdd.length > 0) {

            //ajoute les zones dans la BD
            try {
                
                let res = await ZoneGeo.insertMany(zonesToAdd)

                return res.length

            } catch (e) {
                if (e.name == "MongoNotConnectedError") {
                    throw new BdInacException('BD inaccessible')
                }
                throw e
            }
        }
        else {
            return 0
        }
    },

    updateNewPoisson: async (contactAPI = Contact.contactAPI, APICoordonate = Contact.contactAPI) => {
        
        checkDbConnection()

        //nombre d'occurrence à importer. default = 250
        let nbImport = 250

        let url = "https://api.obis.org/v3/occurrence?size=" + nbImport + "&startdate=" + apiExterneDAO.date

        let d = new Date(Date.now())

        //met à jour la date au bon format
        apiExterneDAO.date = d.toISOString().slice(0, 10) 

        let reponse = await contactAPI(url)

        if (!reponse.ok) {
            throw new ApiInacException("PB API");
        }
        
        let res = []

        try {
            res = (await reponse.json()).results
        }catch(err) {

            throw new ApiInacException("PB API")
        }

        let poissonToAdd = []

        for (let i=0; i < res.length; i++) {

            let elem = res[i]

            try {

                if (elem.species === undefined) {
                    
                    //pour passer cet element
                    throw new Error()
                }

                let zone = await apiExterneDAO.getPoissonZone(elem.decimalLatitude, elem.decimalLongitude, APICoordonate)

                let espece = new OccurenceModel(elem)

                espece.zoneGeo.push(zone)

                poissonToAdd.push(espece)
            }
            catch(err) {

               //en ca de PB API
                if (err.name === "API Inaccessible") {

                    throw new ApiInacException("PB API")
                }

                //console.log(err)
                
                /*else, pass to the next fish*/
            }
        
        }

        if (poissonToAdd.length > 0) {

            //ajoute les poissons dans la BD
            try {
                
                let res = await Espece.insertMany(poissonToAdd)

                return res.length

            } catch (e) {
                if (e.name == "MongoNotConnectedError") {
                    throw new BdInacException('BD inaccessible')
                }
                throw e
            }
        }
        else {
            return 0
        }
    },

    getPoissonZone: async (latitude, longitude, contactAPI = Contact.contactAPI) => {
        
        checkDbConnection()

        if (latitude === undefined || longitude === undefined) {
            
            throw new BadFormatException("format invalide")
        }

        if (typeof(parseFloat(latitude)) === NaN || typeof(parseFloat(longitude)) === NaN) {
            
            throw new BadFormatException("format invalide")
        }

        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    
            throw new IllegalArgumentException("Illegal Argument Error")
        }

        let url = "https://secure.geonames.org/oceanJSON?lat="+ latitude.toString() +"&lng="+ longitude.toString() +"&radius=1&username=nomi"

        try {

            let reponse = await contactAPI(url)
            
            if (!reponse.ok) {
                throw new ApiInacException("PB API");
            }

            let res = {}

            try {
                res = await reponse.json()
            }catch(err) {
                throw new ApiInacException("PB API")
            }

            if (res.status != undefined) {

                if (res.status.value == 15) {
                    throw new NoRespApiException("API Has No Answer For This Data")
                }
            }

            if (res.ocean === undefined) {
                
                throw new ApiInacException("PB API")
            }
            else {

                return res.ocean.name
            }
        }
        catch(err) {

            if (err.name === "API Inaccessible") {

                throw new ApiInacException("PB API")
            }
            else if (err.name === "TypeError") {

                throw new ApiInacException("PB API")
            }
            else if (err.name === "No API Answer Error") {

                throw new NoRespApiException("API Has No Answer For This Data")
            }
        }
    }
}


const Contact = {contactAPI: async(url) => {

    try {

        return await fetch(url, { dispatcher })
    }
    catch(e) {

        throw new ApiInacException("PB API")
    }
}}


export {apiExterneDAO, schemaEspece, schemaZoneGeo}
