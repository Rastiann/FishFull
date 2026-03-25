# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## get /signalements/:password


### CT1 get/signalements/ ROUTE PAS APPELEE CAR CHAMP PASSWORD VIDE

**DT1** :

    BDconnection = true
    MicroserviceConnection = true
    password = ""
    
**Oracle** : 

    status = 400
    messages = Error("Password is required")

---    

### CT2 get /signalements/secret-pass-sae-fish

**DT2** : 

    BDconnection = true
    MicroserviceConnection = true
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 200
    data = dataTests.signalements

---

### CT3 get /signalements/secret-pass-sae-phish

**DT3** : 

    BDconnection = true
    MicroserviceConnection = true
    password = "secret-pass-sae-phish"

**Oracle** : 

    status = 400
    messages = Error("Invalid password")

---

### CT4 get /signalements/errorbd

**DT4** : 

    BDconnection = false
    MicroserviceConnection = true
    password = "errorbd"

**Oracle** : 

    status = 500

### CT5 get /signalements/errorms TEST PROXY

**DT4** : 

    BDconnection = true
    MicroserviceConnection = false
    password = "errorms"

**Oracle** : 

    status = 500
    

