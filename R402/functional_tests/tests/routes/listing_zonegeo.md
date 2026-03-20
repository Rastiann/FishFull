# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## get /zonegeo

### CT1 get /zonegeo

**DT1** : 

    BDconnection = true
    MicroserviceConnection = true

**Oracle** : 

    data = dataTests.zonegeo
    status = 200


---

### CT2 get /zonegeo

**DT2** :

    BDconnection = false
    MicroserviceConnection = true

**Oracle** :

    status = 500

### CT3 get /zonegeo

**DT3** :

    BDconnection = true
    MicroserviceConnection = false

**Oracle** :

    status = 500


