# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findSpeciesById : async (id)

### CT1 Inactive bd

**DT1** :

    BDconnection = false
    id = 4

**Oracle** :

    Exception = BdInacException

### CT2 Valid Id

**DT2** :

    BDconnection = true
    id = 1

**Oracle** :

    data = dataTests.poisson[0]


### CT3  Unexisting Id

**DT3** :

    BDconnection = true
    id = 0

**Oracle** :

    Exception = NotFoundException


### CT4 Illegal Id

**DT4** :

    BDconnection = true
    id = -1

**Oracle** :

    Exception = IllegalArgumentException


### CT5 Invalid Format

**DT5** :

    BDconnection = true
    id = "bonjour"

**Oracle** :

    Exception = BadFormatException