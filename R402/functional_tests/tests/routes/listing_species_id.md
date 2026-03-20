# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## get /listing/id/:id


### CT1 get /listing/id/1

**DT1** : 

    id = 1
    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    data = dataTests.Poisson[0]
    status = 200

### CT2 get /listing/id/100

**DT2** :

    id = 100
    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    status = 400
    messages = Error('espece not found')

### CT3 get /listing/id/0

**DT3** :

    id = 0
    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT4 get /listing/id/coucoubonhomme

**DT4** :

    id = coucoubonhomme
    BDconnexion = True
    MicroserviceConnection = true

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT5 get /listing/id/12

**DT5** :

    id = 12
    BDconnexion = False
    MicroserviceConnection = true

**oracle** : 

    status = 500

### CT6 get /listing/id/12

**DT6** :

    id = 12
    BDconnexion = true
    MicroserviceConnection = false

**oracle** : 

    status = 500