# Données de tests

Les données de tests utilisées seront tirées du fichier dataTests.txt .
Dans le reste du document, ce jeu de données sera nommé dataTests afin faciliter la représentation de l'accès à celle-ci.

## findSingleFilter(type,options)


### CT1 

**DT1** : 

    BDconnection = False
    type = Lieu
    options = [france-mediterranee]

**oracle** : 

    Exception = BdInacException

### CT2

**DT2** : 

    BDconnection = True
    type = Lieu
    options = [salutjexistepas]

**oracle** : 

    Exception = IllegalArgumentException

### CT3

**DT3** : 

    BDconnection = True
    type = Lieu
    options = [france-mediterranee]

**oracle** : 

    data = [dataTests.poisson[2],dataTests.poisson[3],dataTests.poisson[7]]

### CT4

**DT4** : 

    BDconnection = True
    type = Lieu
    options = bonjour

**oracle** : 

    Exception = BadFormatException

### CT5

**DT5** : 

    BDconnection = True
    type = Cladistique
    options = []

**oracle** : 

    Exception = BadFormatException

### CT6

**DT6** : 

    BDconnection = True
    type = Cladistique
    options = [Chordata]

**oracle** : 

    data = dataTests.poisson

### CT7

**DT7** : 

    BDconnection = True
    type = Cladistique
    options = "bonjour"

**oracle** : 

    Exception = BadFormatException

### CT8

**DT8** : 

    BDconnection = True
    type = Distance
    options = [43.0,5.0,1]

**oracle** : 

    data = dataTests.poisson[2]

### CT9

**DT9** : 

    BDconnection = True
    type : Distance
    options : [-91.O,5.0,1]

**oracle** : 

    Exception = IllegalArgumentException

### CT10

**DT10** : 

    BDconnection = True
    type = Distance
    options = [91.O,5.0,1]

**oracle** : 

    Exception = IllegalArgumentException

### CT11

**DT11** : 

    BDconnection = True
    type = Distance
    options = [" ",5.0,1]

**oracle** : 

    Exception = BadFormatException

### CT12

**DT12** : 

    BDconnection = True
    type = Distance
    options = [43.O,-181.0,1]

**oracle** : 

    Exception = IllegalArgumentException

### CT13

**DT13** : 

    BDconnection = True
    type = Distance
    options = [43.O,181.0,1]

**oracle** : 

    Exception = IllegalArgumentException

### CT14

**DT14** : 

    BDconnection = True
    type = Distance
    options = [43.O," ",1]

**oracle** : 

    Exception = BadFormatException

### CT15

**DT15** : 

    BDconnection = True
    type = Distance
    options = [43.O,5.0,0]

**oracle** : 

    Exception = IllegalArgumentException

### CT16

**DT16** : 

    BDconnection = True
    type = Distance
    options = [43.O,5.0," "]

**oracle** : 

    Exception = BadFormatException

### CT17

**DT17** : 

    BDconnection = True
    type = salut
    options = [43.O,5.0,1]

**oracle** : 

    Exception = BadFormatException