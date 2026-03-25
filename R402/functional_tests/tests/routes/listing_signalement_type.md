# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## get /signalement/type

### CT1 get /signalement/type 

**DT1** : 

    BDconnection = true
    MicroserviceConnection = true

**Oracle** : 

    data = ["Pollution", "Autre", "Espèce Inhabituelle", "Concentration Inhabituelle"]
    status = 200


---

### CT2 get /signalement/type pas besoin de bd pour ce test car on a notre enumeration en local

**DT2** :

    BDconnection = false
    MicroserviceConnection = true

**Oracle** :

    status = 500

### CT3 get /signalement/type TEST PROXY

**DT3** :

    BDconnection = true
    MicroserviceConnection = false

**Oracle** :

    status = 500

