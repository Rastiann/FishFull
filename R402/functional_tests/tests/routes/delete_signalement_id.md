## delete /signalement/:id/:password

### CT1 delete /signalement/1/secret-pass-sae-fish

**DT1** :

    bd = false 
    id = 1
    password = "bdpasactive"

**Oracle** : 

    status = 500


### CT2 delete /signalement/1/secret-pass-sae-fish

**DT2** :

    bd = false 
    id = 1
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 200



### CT3 delete /signalement/67/secret-pass-sae-fish

**DT3** :

    bd = false 
    id = 67
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 400
    message = Error("Id not found")
    

### CT4 delete /signalement/0/secret-pass-sae-fish

**DT4** :

    bd = false 
    id = 0
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")


    
### CT5 delete /signalement/test/secret-pass-sae-fish

**DT5** :

    bd = false 
    id = "test"
    password = "secret-pass-sae-fish"

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")



### CT6 delete /signalement/1/

**DT6** :

    bd = false 
    id = 1
    password = ""

**Oracle** : 

    status = 400
    message = Error("Illegal Argument")


### CT7 delete /signalement/1/bonjour

**DT7** :

    bd = false 
    id = 1
    password = "bonjour"

**Oracle** : 

    status = 400
    message = Error("Invalid password")