# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findFilterDistance : async (options)

### CT1 bd inactive

**DT1** :

    BDconnection = false
    options = [43.O,5.0,1]

**Oracle** :

    Exception = BdInacException

---

### CT2 valid option

**DT2** :

    BDconnection = true
    options = [43.O,5.0,1]


**Oracle** : 

    data = dataTests.poisson[2]

### CT3 bad latitude

**DT2** :

    BDconnection = true
    options = [-91,5.0,1]


**Oracle** : 

    Exception = IllegalArgumentException


### CT4 bad latitude 2

**DT4** :

    BDconnection = true
    options = [91,5.0,1]


**Oracle** : 

    Exception = IllegalArgumentException


### CT5 bad latitude format

**DT5** :

    BDconnection = true
    options = ["yo",5.0,1]


**Oracle** : 

    Exception = BadFormatException



### CT6 bad longitude

**DT6** :

    BDconnection = true
    options = [43,-181,1]


**Oracle** : 

    Exception = IllegalArgumentException


### CT7 bad longitude 2

**DT7** :

    BDconnection = true
    options = [43.0,181,1]


**Oracle** : 

    Exception = IllegalArgumentException


### CT8 bad longitude format

**DT8** :

    BDconnection = true
    options = [43.0,"yo",1]


**Oracle** : 

    Exception = BadFormatException

### CT9 bad distance number

**DT9** :

    BDconnection = true
    options = [43.0,5.0,0]


**Oracle** : 

    Exception = IllegalArgumentException


### CT10 bad distance format

**DT9** :

    BDconnection = true
    options = [43.0,5.0,"lul"]


**Oracle** : 

    Exception = BadFormatException