# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## get /listing


### CT1 get /listing

**DT1** : 

    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    data = dataTests.Poisson
    status = 200

### CT2 get /listing

**DT2** :

    BDconnexion = False
    MicroserviceConnection = true

**oracle** : 

    status = 500

### CT3 get /listing

**DT3** :

    BDconnexion = true
    MicroserviceConnection = false

**oracle** : 

    status = 500