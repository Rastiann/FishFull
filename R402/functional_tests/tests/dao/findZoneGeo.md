# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findZoneGeo : async ()

### CT1 Inactive bd

**DT1** : 

    DBconnection = false

**Oracle** : 

    Exception = BdInacException


---

### CT2 OK

**DT2** :

    DBconnection = true

**Oracle** :

    data = dataTests.zonegeo