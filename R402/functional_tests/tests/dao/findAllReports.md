# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findAllReports : async ()


### CT1 All reports with an active bd


**DT** :

    BDconnection = true

**Oracle** :

    data = dataTests.signalements

---    

### CT2 get /signalements/secret-pass-sae-fish

**DT** :

    BDconnection = false

**Oracle** :

    Exception = BdInacException



