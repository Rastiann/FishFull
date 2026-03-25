## delete /signalement/:id/:password

### CT1 delete /signalement/1/microservicepasactive TEST PROXY

**DT1** :

    MicroserviceConnection = false 
    id = 1
    password = "microservicepasactive"

**Oracle** : 

    status = 500


### CT2 delete /signalement/1/secret-pass-sae-fish

**DT2** :

    BDconnection = true
    MicroserviceConnection = true 
    id = 1
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 200



### CT3 delete /signalement/67/secret-pass-sae-fish

**DT3** :

    BDconnection = true
    MicroserviceConnection = true
    id = 67
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 404
    message = Error("report not found")
    

### CT4 delete /signalement/0/secret-pass-sae-fish

**DT4** :

    BDconnection = true
    MicroserviceConnection = true
    id = 0
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")


    
### CT5 delete /signalement/test/secret-pass-sae-fish

**DT5** :

    BDconnection = true
    MicroserviceConnection = true
    id = "test"
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")



### CT6 delete /signalement/1/ TEST IMPOSSIBLE CAR SI ON NE MET PAS DE PASSWORD C'EST LA ROUTE /signalement/:password QUI EST APPELLE DONC ON RETIRE CE TEST

**DT6** :

    BDconnection = true
    MicroserviceConnection = true
    id = 1
    password = ""

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")


### CT7 delete /signalement/1/bonjour

**DT7** :

    BDconnection = true
    MicroserviceConnection = true
    id = 1
    password = "bonjour"

**Oracle** : 

    status = 400
    message = Error("Invalid password")

### CT8 delete /signalement/1/bdpasactive

**DT8** :

    BDconnection = False
    id = 1
    password = "bdpasactive"

**Oracle** :

    status = 500