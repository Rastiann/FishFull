# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## addReport : async (mail,localisation,type,description)

### CT1 bd pas active

**DT1** : 

    DBconnection = false
    mail = "alice@example.com"
    latitude = 54.5
    longitude = 5.6
    type = "Pollution"
    description "la description"

**Oracle** : 

    Exception = BdInacException
    
---


### CT2 OK

**DT2** :

    DBconnection = true
    date= "2026-01-01T00:00:00.000Z"
    mail = "alice@example.com"
    latitude = 90
    longitude = 180
    type = "Pollution"
    description "la description"

**oracle** :

    data = Object
---

### CT3 Mail invalide


**DT3** :

    DBconnection = true
    mail = 67
    latitude = 45.2 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = BadFormatException

---

### CT4 bad latitude argument


**DT4** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = -90.1 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = IllegalArgumentException


---

### CT5 bad latitude argument 2


**DT5** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 90.1 
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = IllegalArgumentException


---

### CT6 bad longitude argument


**DT6** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 45.2
    longitude = -180.1
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = IllegalArgumentException


---

### CT7 bad longitude argument 2 


**DT7** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 180.1
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = IllegalArgumentException


---

### CT8 type invalide


**DT8** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 2.6
    type = 4545
    description "la description"

**Oracle** :

    Exception = BadFormatException

---

### CT9 description vide


**DT9** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 45.2
    longitude = 2.6
    type = "Pollution"
    description ""

**Oracle** :

    Exception = BadFormatException


---

### CT10 latitude vide


**DT10** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = null
    longitude = 2.6
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = BadFormatException


---

### CT11 longitude vide


**DT11** :

    DBconnection = true
    mail = "alice@example.com"
    latitude = 45.2
    longitude = null
    type = "Pollution"
    description "la description"

**Oracle** :

    Exception = BadFormatException