# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTestsAPI.txt
    Il est également supposé qu'au lieu d'utiliser l'API normale, un stub est utilisé à la place, en l'occurrence précisé dans le dossier stubAPIZoneGeo.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## updateNewZoneGeo : async ()


### CT1 API inactive

**DT1** :

    APIStatus = Disabled
    BDAccessible = TRUE
    BDStatus = up to date

**Oracle** :

    Exception = ApiInacException

---

### CT2 BD inactive

**DT2** :

    APIStatus = Enabled
    BDAccessible = False
    BDStatus = up to date

**Oracle** :

    Exception = BdInacException

---

### CT3 BD déjà maj

Utilise dataTests.ZoneGeo1 comme BD de départ.

**DT3** :

    APIStatus = Enabled
    BDAccessible = TRUE
    BDStatus = up to date

**Oracle** :

    res.addCount = 0
    bd.ZoneGeo.findAll() = dataTests.ZoneGea1

---

### CT4 BD pas encore maj

Utilise dataTests.ZoneGeo2 comme BD de départ.

**DT4** :

    APIStatus = Enabled
    BDAccessible = TRUE
    BDStatus = not up to date

**Oracle** :

    res.addCount = 2
    bd.ZoneGeo.findAll() = dataTests.ZoneGea1

---

### CT5 BD vide

Utilise dataTests.ZoneGeo3 comme BD de départ.

**DT4** :

    APIStatus = Enabled
    BDAccessible = TRUE
    BDStatus = empty

**Oracle** :

    res.addCount = 12
    bd.ZoneGeo.findAll() = dataTests.ZoneGea1

