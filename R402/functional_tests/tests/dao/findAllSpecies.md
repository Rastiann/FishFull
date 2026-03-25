# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findAllSpecies : async ()

### CT1 All reports bd active


**DT** :

    BDconnection = true

**Oracle** :

    data = testDataTab

---    

### CT2 All reports bd pas active

**DT** :

    BDconnection = false

**Oracle** :

    Exception = BdInacException



