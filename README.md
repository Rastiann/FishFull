# FishFull — API Documentation

## Qui sommes-nous ?

**FishFull** est une association engagée, composée de 4 membres :

| Membre  |
|---|
| Bastian COCHARD |
| Damien MONNIN |  
| Nolan GRILLET|
|Alex POIRIER|

Notre mission : **militer pour le respect du monde aquatique**, en protégeant la faune et la flore marine grâce à la collecte et l'analyse de données de terrain.

---

## À quoi sert l'API ?

L'API FishFull est composée de **2 micro-services** :

### Service Espèce
Répertorie les espèces marines observées, avec leur localisation et leur date d'observation.

- Lister toutes les espèces
- Récupérer une espèce précise
- Filtrer les espèces selon des critères
- Obtenir des statistiques par zone géographique

### Service Signalement
Permet aux utilisateurs de signaler tout type de problème en mer.

- Observation d'une espèce rare ou protégée
- Détection d'une zone de pollution
- Tout incident menaçant l'écosystème marin

> Ces données nous permettent d'**intervenir rapidement sur le terrain** pour protéger la faune et la flore marine.

---

## Installation & Lancement

### 1. Cloner le dépôt

```bash
git clone https://gitlab.univ-nantes.fr/pub/but/but2/sae4/groupe4/eq_4_05_cochard-bastian_grillet-nolan_monnin-damien_poirier-alex.git
```

### 2. Se placer dans le répertoire proxy

```bash
cd eq_4_05_cochard-bastian_grillet-nolan_monnin-damien_poirier-alex/Projet/proxy
```

### 3. Installer les dépendances

```bash
npm i                  # Installe concurrently
npm run install:all    # Installe toutes les dépendances
```

### 4. Démarrer les services

```bash
npm run start:all
```

> Le démarrage peut prendre quelques instants. (plus ou moins 1 minute et demi)  
> Attendez d'avoir **3 ronds verts** confirmant que les 3 services sont bien lancés.  
> Un rond rouge indique une erreur — relancez simplement la commande. Les erreurs ponctuelles sont normales, l'API externe peut parfois refuser l'accès.
> **Attention** ! — quota API limité Le nombre de requêtes disponibles vers l'API est limité. Ne démarrez pas le serveur plus de 3 fois, au risque que l'API refuse toutes les demandes jusqu'à l'heure suivante.

### 5. Accéder à la documentation interactive

```
http://172.21.180.254:8080/fishfull/doc/
```

Utiliser cette adresse si vous etes sur votre réseau
```
http://127.0.0.1:8080/fishfull/doc/
```

![routes](./images/image.png)

Toutes les routes disponibles sont listées et testables directement depuis le navigateur, avec des exemples inclus.
À noter que pour certaines routes au niveau du micro-service Signalement vous aurez besoin d'un mot de passe, le voici : **secret-pass-sae-fish**

---

## Lancer les tests

Les tests doivent être lancés **séparément** pour chaque micro-service, depuis la racine du projet.

### Service Signalement

```bash
cd Projet/micro-services/service-signalement
npm run test
```

### Service Espèce

```bash
cd ../service-espece/
npm run test
```