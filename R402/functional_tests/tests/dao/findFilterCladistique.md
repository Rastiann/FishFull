# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findFilterCladistique : async (options)

### CT1 bd inactive

**DT** :

    BDconnection = false
    options = [{niveau: "phylum", nom: "Chordata"}]

**Oracle** :

    Exception = BdInacException

---

### CT2 Cladistique without options

**DT** :

    BDconnection = true
    options = []

**Oracle** :

    Exception = IllegalArgumentException


### CT3 Cladistique with one option

**DT** :

    BDconnection = true
    options = [{niveau: "phylum", nom: "Chordata"}]

**Oracle** :

    data = dataTests.poisson

### CT4 Cladistique with a bad param

**DT** :

    BDconnection = true
    options = [{niveau: "invalid", nom: "Chordata"}]

**Oracle** :

    Exception = BadFormatException