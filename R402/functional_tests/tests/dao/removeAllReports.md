# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## removeAllReports : async ()

### CT1 Inactive bd

**DT1** : 

    BDconnection = False

**oracle** :

    Exception = BdInacException

### CT2 BD remplie

**DT2** : 

    BDconnection = True

**oracle** :

    DeletedCount > 0

### CT3 BD vide

**DT3** : 

    BDconnection = True

**oracle** :

    DeletedCount = 0