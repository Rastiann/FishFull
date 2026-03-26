# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## findListFilters : async ()


### CT1 BD active

**DT1** : 

    BDconnexion = True

**oracle** : 

    data = ["Lieu","Cladistique","Distance"]

### CT2 BD inactive (annulée : pas d'acces à la BD nécessaire, donc pas d'erreur BdInacException)

**DT2** :

    BDconnexion = False

**oracle** : 

    Exception : BDInacException