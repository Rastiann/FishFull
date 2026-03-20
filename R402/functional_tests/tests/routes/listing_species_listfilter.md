# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## get /listing/listfilter


### CT1 get /listing/listfilter

**DT1** : 

    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    data = ["Lieu","Cladistique","Distance"]
    status = 200

### CT2 get /listing/listfilter

**DT2** :

    BDconnexion = False
    MicroserviceConnection = true

**oracle** : 

    status = 500

### CT2 get /listing/listfilter

**DT2** :

    BDconnexion = true
    MicroserviceConnection = false

**oracle** : 

    status = 500