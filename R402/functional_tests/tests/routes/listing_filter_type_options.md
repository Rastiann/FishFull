# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## get /listing/filter/:type/[options]


### CT1 get /listing/filter/Lieu/[france-mediterranee]

**DT1** : 

    BDconnexion = False
    MicroserviceConnection = true
    type = Lieu
    options = [france-mediterranee]

**oracle** : 

    status = 500

### CT2 get /listing/filter/Lieu/[salutjexistepas]

**DT2** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Lieu
    options = [salutjexistepas]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT3 get /listing/filter/Lieu/[france-mediterranee]

**DT3** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Lieu
    options = [france-mediterranee]

**oracle** : 

    data = [dataTests.poisson[2],dataTests.poisson[3],dataTests.poisson[7]]
    status = 200

### CT4 get /listing/filter/Lieu/bonjour

**DT4** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Lieu
    options = bonjour

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT5 get /listing/filter/Cladistique/[]

**DT5** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Cladistique
    options = []

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT6 get /listing/filter/Cladistique/[Chordata]

**DT6** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Cladistique
    options = [Chordata]

**oracle** : 

    data = dataTests.poisson
    status = 200

### CT7 get /listing/filter/Cladistique/bonjour

**DT7** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Cladistique
    options = "bonjour"

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT8 get /listing/filter/Distance/[43.O,5.0,1]

**DT8** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.0,5.0,1]

**oracle** : 

    data = dataTests.poisson[2]
    status = 200

### CT9 get /listing/filter/Distance/[-91.O,5.0,1]

**DT9** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [-91.O,5.0,1]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT10 get /listing/filter/Distance/[91.O,5.0,1]

**DT10** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [91.O,5.0,1]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT11 get /listing/filter/Distance/[" ",5.0,1]

**DT11** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [" ",5.0,1]

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT12 get /listing/filter/Distance/[43.O,-181.0,1]

**DT12** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.O,-181.0,1]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT13 get /listing/filter/Distance/[43.O,181.0,1]

**DT13** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.O,181.0,1]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT14 get /listing/filter/Distance/[43.O," ",1]

**DT14** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.O," ",1]

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT15 get /listing/filter/Distance/[43.O,5.0,0]

**DT15** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.O,5.0,0]

**oracle** : 

    status = 400
    messages = Error('illegal argument')

### CT16 get /listing/filter/Distance/[43.O,5.0," "]

**DT16** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = Distance
    options = [43.O,5.0," "]

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT17 get /listing/filter/salut/[43.O,5.0,1]

**DT17** : 

    BDconnexion = True
    MicroserviceConnection = true
    type = salut
    options = [43.O,5.0,1]

**oracle** : 

    status = 400
    messages = Error('format invalide')

### CT18 get /listing/filter/salut/[43.O,5.0,1] (annulé)

**DT18** :

    MicroserviceConnection = False
    DBconnection = True

**Oracle** :

    status = 500