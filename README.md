# EDVAC — Architecture de Von Neumann

## Présentation du projet

Ce projet est un site web pédagogique consacré à l'architecture de Von Neumann et à l'ordinateur EDVAC (*Electronic Discrete Variable Automatic Computer*).

Son objectif est de présenter le fonctionnement interne d'un ordinateur, depuis ses composants matériels jusqu'à l'exécution des instructions par le processeur.

Le site combine des explications théoriques, des éléments interactifs, un quiz et un simulateur de processeur 8 bits développé en JavaScript.

## Fonctionnalités du site

### 1. Accueil
Présentation générale du projet et introduction à l'architecture de Von Neumann.

### 2. Les composants
Découverte des principaux éléments d'un ordinateur :
- Unité de contrôle (Control Unit).
- Unité arithmétique et logique (ALU).
- Registres.
- Mémoire.
- Entrées et sorties.

### 3. Le cycle d'instruction
Explication des différentes étapes du cycle d'exécution :
- **Fetch** : récupération de l'instruction en mémoire.
- **Decode** : décodage de l'instruction.
- **Execute** : exécution de l'opération demandée.

### 4. Le matériel
Présentation des éléments matériels et de leur rôle dans le fonctionnement d'un ordinateur.

### 5. Quiz
Un questionnaire interactif permettant de vérifier les connaissances acquises sur l'architecture de Von Neumann.

### 6. Simulateur VN-8
Un simulateur pédagogique d'un processeur 8 bits développé en JavaScript.

Il permet de manipuler les registres, de charger des programmes en mémoire et d'observer leur exécution.

---

## Documentation du simulateur VN-8

### Présentation

Le VN-8 est un processeur pédagogique 8 bits conçu pour illustrer le fonctionnement d'un ordinateur basé sur l'architecture de Von Neumann.

Il possède :
- Une mémoire de **256 octets**, avec des adresses allant de 0 à 255.
- Un registre **PC** (Program Counter).
- Un registre **IR** (Instruction Register).
- Un registre **ACC** (Accumulator).
- Un ensemble d'instructions permettant de manipuler les données en mémoire et d'effectuer des opérations arithmétiques.

Les instructions et les données sont stockées dans la même mémoire, conformément au principe de l'architecture de Von Neumann.

### Importer et charger un programme

Deux méthodes permettent d'utiliser un programme dans le simulateur.

**Méthode 1 : écrire directement le programme**

Il suffit de saisir les instructions dans la zone d'édition prévue à cet effet.

**Méthode 2 : importer un fichier**

Il est également possible d'importer un programme depuis un fichier texte `.txt` :

1. Cliquer sur le bouton d'importation de fichier.
2. Sélectionner un fichier `.txt` contenant le programme assembleur.
3. Le contenu du fichier est automatiquement transféré dans l'éditeur.
4. Cliquer sur **Compiler et charger** pour compiler le programme et le placer en mémoire.

L'importation du fichier ne lance pas automatiquement le programme.

### Jeu d'instructions

Le VN-8 utilise un petit langage assembleur composé des instructions suivantes :

| Instruction | Fonction |
|---|---|
| `LOAD n` | Charge dans ACC la valeur stockée à l'adresse mémoire n. |
| `ADD n` | Ajoute à ACC la valeur stockée à l'adresse mémoire n. |
| `STORE n` | Stocke la valeur de ACC à l'adresse mémoire n. |
| `LOADI n` | Charge directement la valeur n dans ACC. |
| `HALT` | Arrête l'exécution du programme. |

Les opérandes des instructions `LOAD`, `ADD` et `STORE` représentent des adresses mémoire. Pour `LOADI`, l'opérande représente directement une valeur.

Les valeurs manipulées sont codées sur 8 bits, soit de 0 à 255. Les résultats arithmétiques sont donc limités à cette plage.

### Exemple de programme

Voici un programme qui additionne 5 et 7, puis stocke le résultat en mémoire :

```asm
LOADI 5
STORE 10
LOADI 7
ADD 10
STORE 11
HALT
```

**Explication étape par étape :**

1. `LOADI 5` : charge la valeur 5 dans l'accumulateur.
2. `STORE 10` : enregistre la valeur 5 à l'adresse mémoire 10.
3. `LOADI 7` : charge la valeur 7 dans l'accumulateur.
4. `ADD 10` : ajoute à l'accumulateur la valeur contenue à l'adresse 10. L'accumulateur contient maintenant 12.
5. `STORE 11` : enregistre le résultat 12 à l'adresse mémoire 11.
6. `HALT` : arrête le processeur.

À la fin de l'exécution :
- `ACC = 12`
- `RAM[10] = 5`
- `RAM[11] = 12`

### Fonctionnement du processeur

Le processeur fonctionne selon le cycle d'instruction de Von Neumann, composé de trois étapes.

**1. Fetch — Récupération**

Le processeur utilise le registre PC pour déterminer l'adresse de la prochaine instruction à récupérer dans la mémoire.

L'instruction est placée dans le registre IR et le PC est incrémenté.

**2. Decode — Décodage**

L'unité de contrôle interprète l'instruction récupérée afin de déterminer quelle opération doit être effectuée et si un opérande doit être récupéré.

**3. Execute — Exécution**

Le processeur effectue l'opération demandée : chargement d'une valeur, addition, stockage en mémoire ou arrêt du programme.

Ce cycle se répète jusqu'à ce qu'une instruction `HALT` soit rencontrée ou qu'une erreur d'exécution interrompe le processeur.

### Commandes du simulateur

| Commande | Fonction |
|---|---|
| **Run** | Lance l'exécution automatique du programme. |
| **Pause** | Met en pause l'exécution. |
| **Stop** | Arrête l'exécution et réinitialise les registres. |
| **Step** | Exécute une instruction à la fois. |
| **Clear Memory** | Efface le contenu de la mémoire. |

---

## Organisation du travail

Le projet a été réalisé en équipe, avec une répartition des différentes pages et fonctionnalités.

| Membre | Travail réalisé |
|---|---|
| Gabin | `index.html`, `accueil.css` |
| Anass | `cycle.html`, `cycle.css` |
| Abde | `components.html`, `components.css` |
| Thibaud | Tous les autres fichiers et fonctionnalités : simulateur VN-8, moteur CPU, assembleur, quiz, pages restantes, navigation, thème et intégration générale. |

## Technologies utilisées

- **HTML5** : structure des pages web.
- **CSS3** : mise en forme et adaptation aux différentes tailles d'écran.
- **JavaScript** : interactions, quiz, navigation et simulateur.
- **GitHub** : gestion du code source et collaboration.
- **GitHub Pages** : hébergement du site.

## Accès au projet

Le site est accessible directement en ligne :

https://evolib82.github.io/Page_web/

Le dépôt source est disponible sur GitHub :

https://github.com/EvoliB82/Page_web

Il est également possible de télécharger ou de cloner le dépôt pour exécuter le projet localement.

---

## Objectif pédagogique

Ce projet vise à rendre compréhensible une architecture fondamentale de l'informatique.

En associant théorie et pratique, il permet de découvrir comment les instructions et les données sont stockées dans une mémoire commune, comment le processeur les traite et comment les différents composants collaborent pour exécuter un programme.

**Projet réalisé dans le cadre d'un travail scolaire sur l'architecture de Von Neumann et l'EDVAC.**
