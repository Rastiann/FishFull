# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findFilterLieu : async (options)

### CT1 Inactive bd

**DT** :

    BDconnection = false
    options = ["france"]

**Oracle** :

    Exception = BdInacException

---

### CT2 Lieu without options

**DT2** :

    BDconnection = true
    options = []

**Oracle** :

    Exception = IllegalArgumentException

### CT3 Lieu with a correct option

**DT3** :

    BDconnection = true
    options = ["france-mediterranee"]

**Oracle** :

    data = [dataTests.poisson[2],dataTests.poisson[3],dataTests.poisson[7]]


### CT4 Invalid option

**DT4** :

    BDconnection = true
    options = ["jexistepas"]

**Oracle** :

    Exception = BadFormatException


