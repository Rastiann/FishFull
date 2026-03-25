# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt.
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## DELETE /signalement/:password

### CT1 DELETE /signalement/secret-pass-sae-fish TEST PROXY DONC RETIRE

**DT1** : 

    MicroserviceConnection = False 
    BDconnection = true
    password = secret-pass-sae-fish

**oracle** :

    status = 500

### CT2 DELETE /signalement/secret-pass-sae-fish

**DT2** : 

    MicroserviceConnection = True
    BDconnection = true
    password = secret-pass-sae-fish

**oracle** :

    status = 200

### CT3 DELETE /signalement/salutjexistepas

**DT3** : 

    MicroserviceConnection = True
    BDconnection = true
    password = salutjexistepas

**oracle** :

    status = 400
    message = Error('invalid password')

### CT4 DELETE /signalement SI PAS DE PASSWORD ALORS ROUTE DELETE /signalement/ PAS APPELE DONC PAS DE TEST

**DT4** : 

    MicroserviceConnection = True
    BDconnection = true
    password = null

**oracle** :

    status = 400
    message = Error('illegal argument')

### CT5 DELETE /signalement/secret-pass-sae-fish

**DT5** : 

    MicroserviceConnection = True
    BDconnection = false
    password = secret-pass-sae-fish

**oracle** :

    status = 500