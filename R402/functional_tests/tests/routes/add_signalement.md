# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## post /signalement

### CT1 post /signalement

**DT1** : 

    DBconnection = false
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 54.5
    longitude = 5.6
    type = "Pollution"
    description "la description"

**Oracle** : 

    status = 500
    
---

### CT2 post /signalement

**DT2** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 90
    longitude = 180
    type = "Pollution"
    description "la description"

**Oracle** :

    json = object // nouvel objet crée (voir DT2)
    status = 200

---

### CT3 post /signalement


**DT3** :

    DBconnection = true
    MicroserviceConnection = True
    mail = 67
    latitude = 45.2 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("format invalide")

---

### CT4 post /signalement


**DT4** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = -90.1 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("illegal argument")


---

### CT5 post /signalement


**DT5** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 90.1 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("illegal argument")


---

### CT6 post /signalement


**DT6** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 45.2
    longitude = -180.1
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("illegal argument")


---

### CT7 post /signalement


**DT7** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 180.1
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("illegal argument")


---

### CT8 post /signalement


**DT8** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 2.6
    type = 4545
    description "la description"

**Oracle** :

    status = 400
    message = Error("format invalide")

---

### CT9 post /signalement


**DT9** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 2.6
    type = "Pollution"
    description ""

**Oracle** :

    status = 400
    message = Error("format invalide")


---

### CT10 post /signalement


**DT10** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = null
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("format invalide")


---

### CT11 post /signalement


**DT11** :

    DBconnection = true
    MicroserviceConnection = True
    mail = "alice@example.com"
    latitude = 45.2
    longitude = null
    type = "Pollution"
    description "la description"

**Oracle** :

    status = 400
    message = Error("format invalide")

### CT12

**DT12** :

    MicroserviceConnection = False
    DBconnection = True

**Oracle** :

    status = 500