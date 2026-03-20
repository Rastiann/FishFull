# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci.

## get /statistique/:zone/[dates]

### CT1 get /statistique/asie-est/[]

**DT1** :

    MicroserviceConnection = True
    DBconnection = False

**Oracle** :

    status = 500

### CT2 get /statistique/asie-est/[]

**DT2** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "asie-est"
    dates.length = 0
    date1 = null
    date2 = null

**Oracle** :

    status = 200
    data = statistiques

### CT3 get /statistique/usa-cote-ouest/[2021,null]

**DT3** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 0
    date1 = 2021
    date2 = null

**Oracle** :

    status = 200
    data = dataTests.poisson[6]

### CT4 get /statistique/usa-cote-ouest/[null,2021]

**DT4** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 1
    date1 = null
    date2 = 2021

**Oracle** :

    status = 200
    data = dataTests.poisson[6]

### CT5 get /statistique/usa-cote-ouest/[2021,2025]

**DT5** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = 2021
    date2 = 2025

**Oracle** :

    status = 200
    data = dataTests.poisson[6]

### CT6 get /statistique/jexistepas/[]

**DT6** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "jexistepas"

**Oracle** :

    status = 400
    message = Error('unregistered zone')

### CT7 get /statistique/null/[]

**DT7** :

    MicroserviceConnection = True
    DBconnection = true
    zone = null

**Oracle** :

    status = 400
    message = Error('bad parameters')

### CT8 get /statistique/usa-cote-ouest/["yo",null]

**DT8** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 1
    date1 = "yo"
    date2 = null

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT9 get /statistique/usa-cote-ouest/[null,"yo"]

**DT9** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 1
    date1 = "yo"
    date2 = null

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT10 get /statistique/usa-cote-ouest/[1899,2000]

**DT10** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = 1899
    date2 = 2000

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT11 get /statistique/usa-cote-ouest/[dateActuelle+1,2000]

**DT11** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = dateActuelle+1
    date2 = 2000

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT12 get /statistique/usa-cote-ouest/[2000,1899]

**DT12** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = 2000
    date2 = 1899

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT13 get /statistique/usa-cote-ouest/[2000,dateActuelle+1]

**DT13** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = 2000
    date2 = dateActuelle+1

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT14 get /statistique/usa-cote-ouest/[2000,2000,2000]

**DT14** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 3
    date1 = 2000
    date2 = 2000
    date3 = 2000

**Oracle** :

    status = 400
    message = Error('illegal argument')

### CT15 get /statistique/usa-cote-ouest/[null,"yo"]

**DT15** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 1
    date1 = null
    date2 = "yo"

**Oracle** :

    status = 400
    message = Error('bad parameters')

### CT16 get /statistique/usa-cote-ouest/["yo",null]

**DT16** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 1
    date1 = "yo"
    date2 = null

**Oracle** :

    status = 400
    message = Error('bad parameters')

### CT17 get /statistique/usa-cote-ouest/[2000,"yo"]

**DT17** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = 2000
    date2 = "yo"

**Oracle** :

    status = 400
    message = Error('bad parameters')

### CT18 get /statistique/usa-cote-ouest/["yo",2000]

**DT18** :

    MicroserviceConnection = True
    DBconnection = true
    zone = "usa-cote-ouest"
    dates.length = 2
    date1 = "yo"
    date2 = 2000

**Oracle** :

    status = 400
    message = Error('bad parameters')

### CT19 get /statistique/asie-est/[]

**DT19** :

    MicroserviceConnection = False
    DBconnection = True

**Oracle** :

    status = 500