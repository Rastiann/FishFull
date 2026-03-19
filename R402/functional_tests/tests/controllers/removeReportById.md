## removeReportById : async (id)


### CT1 

**CT1** :

    bd = false
    id = 1

**Oracle**:

    Exception = BdInacException


### CT2 

**CT2** :

    bd = true
    id = 1

**Oracle**:

    deletedCount = 1


### CT3 

**CT3** :

    bd = true
    id = 67

**Oracle**:

    deletedCount = 0



### CT4

**CT4** :

    bd = true
    id = 0

**Oracle**:

    Exception = IllegalArgumentException




### CT5

**CT5** :

    bd = true
    id = "nolan grillade"

**Oracle**:

    Exception = BadFormatException



### CT6

**CT6** :

    bd = true
    id = null

**Oracle**:

    Exception = IllegalArgumentException
