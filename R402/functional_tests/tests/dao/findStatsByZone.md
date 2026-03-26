# Données de tests

    Les données de tests utilisées seront tirées du fichier dataTests.txt

    Dans le reste du document, ce jeu de données sera nommé dataTests afin de faciliter la représentation de l'accès à celle-ci. 


## findStatsByZone : async (zone, dates = [dateActuelle, dateActuelle])

### CT1 Inactive bd

**DT1** :

    BDconnection = false
    zone = "france"
    dates.length = 2
    date1 = 2020
    date2 = 2026

**Oracle** :

    Exception = BdInacException


### CT2 without dates

**DT2** :

    BDconnection = true
    zone = "france-mediterranee"
    dates.length = 0
    date1 = null
    date2 = null

**Oracle** :

    data = [dataTests.poisson[2],dataTests.poisson[3],dataTests.poisson[7]]


### CT3

**DT3** :

    BDconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = 2019
    date2 = null

**Oracle** :

    data = dataTests.poisson[4]

### CT4

**DT4** :

    BDconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = null
    date2 = 2019

**Oracle** :

    data = dataTests.poisson[4]



### CT5

**DT5** :

    BDconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = 2019
    date2 = 2020

**Oracle** :

    data = [dataTests.poisson[3], dataTests.poisson[4], dataTests.poisson[7]] 


### CT6

**DT6** :

    DBconnection = true
    zone = "bonjour"
    dates.length = 2
    date1 = 2019
    date2 = 2020

**Oracle** :

    Exception = ZoneNotRegisteredException


### CT7

**DT7** :

    DBconnection = true
    zone = 67
    dates.length = 2
    date1 = 2019
    date2 = 2020


**Oracle** :

    Exception = BadFormatException


### CT8

**DT8** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = "jsuisinvalide"
    date2 = null


**Oracle** :

    Exception = IllegalArgumentException


### CT9

**DT9** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = null
    date2 = "jsuisinvalide"


**Oracle** :

    Exception = IllegalArgumentException

### CT10

**DT10** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = 1899
    date2 = 2025


**Oracle** :

    Exception = IllegalArgumentException

### CT11

**DT11** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = 1901
    date2 = dateActuelle+1


**Oracle** :

    Exception = IllegalArgumentException


### CT12

**DT12** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = 2025
    date2 = 1899


**Oracle** :

    Exception = IllegalArgumentException

### CT13

**DT13** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = dateActuelle+1
    date2 = 2025


**Oracle** :

    Exception = IllegalArgumentException

### CT14

**DT14** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 3
    date1 = 2020
    date2 = 2026
    date3 = 2026


**Oracle** :

    Exception = IllegalArgumentException


### CT15

**DT15** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = "bonjour"
    date2 = null

**Oracle** :

    Exception = BadFormatException


### CT16

**DT16** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 1
    date1 = null
    date2 = "bonjour"

**Oracle** :

    Exception = BadFormatException


### CT17

 **DT17** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = "test"
    date2 = 2025

**Oracle** :

    Exception = BadFormatException


### CT18

 **DT18** :

    DBconnection = true
    zone = "france-mediterranee"
    dates.length = 2
    date1 = 2025
    date2 = "test"

**Oracle** :

    Exception = BadFormatException