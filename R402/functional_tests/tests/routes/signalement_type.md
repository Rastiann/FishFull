# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## get /signalement/type

### CT1 get /signalement/type

**DT1** : 

    DBconnection = true

**Oracle** : 

    data = ["Pollution", "Poisson mort", "Espèce invasive"]
    status = 200


---

### CT2 get /signalement/type

**DT2** :

    DBconnection = false

**Oracle** :

    status = 500


