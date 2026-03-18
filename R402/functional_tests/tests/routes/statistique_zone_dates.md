# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## get /statistique/:zone/[dates]

### CT1 get /statistique/asie-est/[2020,2026]

**DT1** : 

    DBconnection = true
    zone = "asie-est"
    dates.length = 2
    date1 = 2020
    date2 = 2026
    

**Oracle** : 

    status = 400
    message = Error("unregistered zone)
    
---

### CT2 get /statistique/451/[2020,2026]


**DT2** :

    zone = 451
    DBconnection = true
    dates.length = 2
    date1 = 2020
    date2 = 2026

**Oracle** :

    status = 400
    message = Error("bad parameters")


---

### CT3  get /statistique/france/[2020,2026]


**DT3** :

    zone = "france"
    DBconnection = false
    dates.length = 2
    date1 = 2020
    date2 = 2026

**Oracle** :

    status = 500
    

---

### CT4  get /statistique/france/[2020,2026,2030]


**DT4** :

    zone = "france"
    DBconnection = true
    dates.length = 3
    date1 = 2020
    date2 = 2026

**Oracle** :

    status = 400
    message = Error("bad parameters")



---

### CT5  get /statistique/france/[2020,2026,2030]


**DT5** :

    zone = "france"
    DBconnection = true
    dates.length = 3
    date1 = 2020
    date2 = 2026

**Oracle** :

    status = 400
    message = Error("bad parameters")


### CT6 get /statistique/france/[1899,2026]

**DT6** :

    zone = "france"
    DBconnection = true
    dates.length = 2
    date1 = 1899
    date2 = 2026

**Oracle** :

    status = 400
    message = Error("bad parameters")


### CT7 get /statistique/france/[2027,2026]


**DT7** :

    zone = "france"
    DBconnection = true
    dates.length = 2
    date1 = 2027
    date2 = 2026

**Oracle** :

    status = 400
    message = Error("bad parameters")

### CT8 get /statistique/france/[2020,1899]


**DT8** :

    zone = "france"
    DBconnection = true
    dates.length = 2
    date1 = 2020
    date2 = 1899

**Oracle** :

    status = 400
    message = Error("bad parameters")


### CT9 get /statistique/france/[1899,2020]


**DT9** :

    zone = "france"
    DBconnection = true
    dates.length = 2
    date1 = 2020
    date2 = 1899

**Oracle** :

    status = 400
    message = Error("bad parameters")



### CT10 get /statistique/france/


**DT10** :

    zone = "france"
    DBconnection = true
    dates.length = 0
    date1 = null
    date2 = null

**Oracle** :

    status = 200
    data = {}


### CT11 get /statistique/france/[2019]


**DT10** :

    zone = "france"
    DBconnection = true
    dates.length = 1
    date1 = 2019
    date2 = null

**Oracle** :

    status = 200
    data = dataTests.poisson[4] 



### CT11 get /statistique/france/[2019]


**DT10** :

    zone = "france"
    DBconnection = true
    dates.length = 1
    date1 = null
    date2 = 2019

**Oracle** :

    status = 200
    data = dataTests.poisson[4] 


### CT11 get /statistique/france/[2019,2020]

**DT10** :

    zone = "france"
    DBconnection = true
    dates.length = 2
    date1 = 2019
    date2 = 2020

**Oracle** :

    status = 200
    data = [dataTests.poisson[3], dataTests.poisson[4], dataTests.poisson[7]] 