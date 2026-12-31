# EDVAC — Architecture de Von Neumann

## Présentation du projet

Ce projet est un site web pédagogique consacré à l'architecture de Von Neumann et à l'ordinateur EDVAC.

Il permet de découvrir le fonctionnement interne d'un ordinateur, ses différents composants et le cycle d'exécution des instructions. Il propose également un simulateur interactif permettant de manipuler un processeur simplifié de 8 bits.

## Fonctionnalités du site

Le site est composé de plusieurs pages :

- **Accueil (`index.html`)** : présentation du projet et de l'architecture de Von Neumann.
- **Composants (`composants.html`)** : découverte des différents composants d'un ordinateur.
- **Cycle d'instruction (`cycle.html`)** : explication des étapes Fetch, Decode et Execute.
- **Matériel (`materiel.html`)** : présentation des éléments matériels.
- **Quiz (`quiz.html`)** : questionnaire interactif pour tester ses connaissances.
- **Simulateur (`simulator/simulator.html`)** : simulation d'un processeur pédagogique 8 bits, le VN-8.

## Technologies utilisées

- HTML5 : structure des pages.
- CSS3 : mise en forme et design.
- JavaScript : interactions et fonctionnement du simulateur.
- Git et GitHub : gestion du projet et travail collaboratif.
- GitHub Pages : hébergement du site.

---

# Simulateur VN-8

## Présentation

Le simulateur VN-8 reproduit le fonctionnement d'un processeur pédagogique 8 bits inspiré de l'architecture de Von Neumann.

Il possède les caractéristiques suivantes :

- Processeur 8 bits.
- Mémoire RAM de 256 octets, avec des adresses allant de 0 à 255.
- Registre PC (*Program Counter*) : contient l'adresse de la prochaine instruction.
- Registre IR (*Instruction Register*) : contient l'instruction en cours.
- Registre ACC (*Accumulator*) : stocke les résultats des opérations.
- Cycle d'exécution Fetch – Decode – Execute.

Les instructions et les données sont stockées dans la même mémoire, conformément au principe de l'architecture de Von Neumann.

## Charger un programme

Deux méthodes permettent d'écrire un programme :

1. **Éditeur intégré** : écrire directement les instructions dans la zone de texte du simulateur.
2. **Importation d'un fichier** : sélectionner un fichier `.txt` contenant un programme assembleur.

Après avoir écrit ou importé un programme, cliquer sur **« Compiler et charger »**.

Le programme est alors :
1. Analysé et vérifié par l'assembleur.
2. Converti en code machine.
3. Chargé progressivement dans la RAM selon la fréquence de chargement choisie.

Une fois le chargement terminé, le programme peut être exécuté.

## Exemples de programmes

Le dossier `simulator/exemples/` contient plusieurs fichiers `.txt` proposant des exemples de programmes assembleur compatibles avec le VN-8.

Ces fichiers permettent de découvrir les différentes instructions et de tester le fonctionnement du processeur.

Pour les utiliser :
1. Ouvrir le dossier `simulator/exemples/`.
2. Choisir et télécharger un fichier `.txt`.
3. Ouvrir le simulateur VN-8.
4. Importer le fichier avec le bouton **« Importer un fichier .txt »**.
5. Cliquer sur **« Compiler et charger »**.
6. Lancer l'exécution avec **Run** ou avancer instruction par instruction avec **Step**.

## Instructions disponibles

Le VN-8 possède cinq instructions :

| Instruction | Fonction |
|---|---|
| `LOAD n` | Charge dans ACC la valeur située à l'adresse RAM[n]. |
| `ADD n` | Ajoute à ACC la valeur située à l'adresse RAM[n]. |
| `STORE n` | Stocke la valeur de ACC à l'adresse RAM[n]. |
| `LOADI n` | Charge directement la valeur n dans ACC. |
| `HALT` | Arrête l'exécution du programme. |

Les opérandes sont des entiers compris entre 0 et 255.

**Différence entre LOAD et LOADI :**
- `LOAD 10` charge dans ACC le contenu de la case mémoire 10.
- `LOADI 10` charge directement la valeur 10 dans ACC.

Les opérations arithmétiques sont limitées à 8 bits : les résultats sont calculés modulo 256.

## Exemple de programme

```asm
LOADI 5
STORE 10
LOADI 7
ADD 10
STORE 11
HALT
```

**Explication du fonctionnement :**

| Étape | Instruction | Résultat |
|---|---|---|
| 1 | `LOADI 5` | ACC = 5 |
| 2 | `STORE 10` | RAM[10] = 5 |
| 3 | `LOADI 7` | ACC = 7 |
| 4 | `ADD 10` | ACC = 12 |
| 5 | `STORE 11` | RAM[11] = 12 |
| 6 | `HALT` | Arrêt du processeur |

Résultat final :
- ACC = 12
- RAM[10] = 5
- RAM[11] = 12

## Commandes du simulateur

| Commande | Fonction |
|---|---|
| Run | Lance l'exécution automatique du programme. |
| Pause | Met en pause l'exécution. |
| Stop | Arrête le processeur et réinitialise ses registres. |
| Step | Exécute une seule instruction. |
| Effacer la mémoire | Vide entièrement la RAM. |

La commande Stop réinitialise les registres du processeur, mais ne vide pas la RAM.

## Fréquences

Le simulateur propose deux réglages indépendants :

- **Fréquence de chargement** : contrôle la vitesse à laquelle les octets du programme sont copiés dans la RAM.
- **Fréquence du processeur** : contrôle la vitesse d'exécution des instructions en mode Run.

Cela permet d'observer séparément le chargement du programme et son exécution.

---

# Répartition du travail

| Membre | Travail réalisé |
|---|---|
| Gabin | `index.html` et `accueil.css` : page d'accueil. |
| Anass | `cycle.html` et `cycle.css` : page sur le cycle d'instruction. |
| Abde | `components.html` et `components.css` : page sur les composants. |
| Thibaud | Simulateur VN-8, moteur CPU, assembleur, quiz, autres pages, navigation, thème et intégration générale. |

---

# Accès au projet

- **Site web :** https://evolib82.github.io/Page_web/
- **Dépôt GitHub :** https://github.com/EvoliB82/Page_web

---

# Objectif pédagogique

Ce projet a pour objectif de rendre l'architecture de Von Neumann plus accessible grâce à des explications, des illustrations et des interactions.

Le simulateur VN-8 permet notamment de comprendre concrètement comment un processeur récupère, décode et exécute des instructions, tout en utilisant une mémoire commune pour les programmes et les données.
