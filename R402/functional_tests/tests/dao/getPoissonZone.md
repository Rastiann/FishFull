# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt
    Il est également supposé qu'au lieu d'utiliser l'API normale, un stub est utilisé à la place, en l'occurrence précisé dans le dossier stubAPICoordonate.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## getPoissonZone : async (latitude, longitude)


### CT1 API inactive

**DT1** :

    APIStatus = Disabled
    latitude = 40.1
    longitude = -30.1

**Oracle** :

    Exception = ApiInacException

---

### CT2 Valide

**DT2** :

    APIStatus = Enabled
    latitude = 40.1
    longitude = -30.1

**Oracle** :

    data = "Bay of Biscay"

---

### CT3 latitude trop basse

**DT3** :

    APIStatus = Enabled
    latitude = -245.0
    longitude = -30.1

**Oracle** :

    Exception = IllegalArgumentException

---

### CT4 latitude trop haute

**DT4** :

    APIStatus = Enabled
    latitude = 93.8
    longitude = -30.1

**Oracle** :

    Exception = IllegalArgumentException

---

### CT5 latitude null

**DT5** :

    APIStatus = Enabled
    latitude = null
    longitude = -30.1

**Oracle** :

    Exception = BadFormatException

---

### CT6 longitude trop basse

**DT6** :

    APIStatus = Enabled
    latitude = 40.1
    longitude = -330.1

**Oracle** :

    Exception = IllegalArgumentException

---


### CT7 longitude trop haute

**DT7** :

    APIStatus = Enabled
    latitude = 40.1
    longitude = 350.1

**Oracle** :

    Exception = IllegalArgumentException

---

### CT8 longitude null

**DT8** :

    APIStatus = Enabled
    latitude = 40.1
    longitude = null

**Oracle** :

    Exception = BadFormatException

---

