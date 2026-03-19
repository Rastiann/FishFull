# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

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

!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

### CT3 BD déjà maj

**DT3** :

    APIStatus = Enabled
    BDAccessible = TRUE
    BDStatus = up to date

**Oracle** :

    Exception = IllegalArgumentException

---

### CT4 BD pas encore maj

**DT4** :

    APIStatus = Enabled
    BDAccessible = TRUE
    BDStatus = not up to date

**Oracle** :

    Exception = IllegalArgumentException

!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
