# EDVAC — Architecture de Von Neumann

Site web pédagogique consacré à l'EDVAC et à l'architecture de Von Neumann.

L'objectif est de présenter le fonctionnement d'un ordinateur à travers ses composants, son cycle d'instruction et des outils interactifs permettant de comprendre son fonctionnement.

---

## 1. Structure du projet

```text
EDVAC/
│
├── index.html
├── composants.html
├── cycle.html
├── materiel.html
├── quiz.html
│
├── style.css
│
├── css/
│   └── (styles spécifiques aux pages)
│
├── js/
│   ├── code.js
│   ├── components.js
│   ├── cycle.js
│   └── quiz.js
│
└── README.md
```

## 2. Tronc commun

Tous les fichiers HTML doivent respecter la même structure générale.

### HTML
Chaque page doit contenir :
- Le même en-tête.
- La même barre de navigation.
- Le bouton de changement de thème.
- Une balise `<main>` contenant le contenu spécifique à la page.
- Le chargement du JavaScript commun.

### CSS — `style.css`

Ce fichier contient les styles communs à toutes les pages :
- Couleurs et variables globales.
- Typographie.
- Navigation.
- Boutons.
- Champs de saisie.
- Tableaux.
- Mode sombre.
- Mise en page générale.

Les styles propres à une page doivent être placés dans un fichier CSS séparé, chargé après `style.css`.

### JavaScript — `js/code.js`

Ce fichier gère les fonctionnalités communes :
- Navigation entre les pages.
- Identification de la page active.
- Changement de thème clair/sombre.
- Conservation du thème choisi avec `localStorage`.

**Important :** ne pas modifier les identifiants et les classes utilisés par le tronc commun sans coordination.

---

## 3. Organisation des pages

| Fichier | Fonction |
|---|---|
| `index.html` | Présentation générale du projet |
| `composants.html` | Présentation des composants de l'ordinateur |
| `cycle.html` | Simulation du cycle d'instruction |
| `materiel.html` | Présentation du matériel et de l'architecture physique |
| `quiz.html` | Quiz pour vérifier les connaissances |

Chaque page possède son propre contenu et, si nécessaire, ses propres fichiers CSS et JavaScript.

---

## 4. Conventions de développement

Pour faciliter le travail en groupe :

- Utiliser des noms de fichiers explicites.
- Conserver les mêmes conventions de nommage.
- Indenter correctement le HTML, le CSS et le JavaScript.
- Éviter de modifier les fichiers communs sans prévenir les autres.
- Tester les fonctionnalités après chaque modification.
- Ne pas dupliquer inutilement du code déjà présent dans le tronc commun.
- Vérifier les chemins des fichiers lors de leur importation.

### Chargement des fichiers

CSS commun :
```html
<link rel="stylesheet" href="style.css">
```

CSS spécifique :
```html
<link rel="stylesheet" href="css/nom-page.css">
```

JavaScript commun :
```html
<script src="js/code.js"></script>
```

JavaScript spécifique :
```html
<script src="js/nom-page.js" defer></script>
```

---

## 5. Git et collaboration

Le projet est partagé sur GitHub.

Avant de commencer à travailler :
1. Récupérer la dernière version du projet.
2. Vérifier les éventuelles modifications des autres membres.
3. Travailler principalement sur les fichiers attribués.
4. Tester les modifications.
5. Envoyer ses changements sur GitHub.

Éviter de modifier simultanément les mêmes fichiers afin de limiter les conflits.

---

## 6. Objectif final

Le site doit être :
- Fonctionnel et cohérent.
- Facile à utiliser.
- Visuellement homogène.
- Pédagogique et scientifiquement correct.
- Interactif lorsque cela est pertinent.

**Le tronc commun constitue la base du projet : il doit rester stable pour permettre à chaque partie d'être développée indépendamment.**

---

*README provisoire — à compléter au fur et à mesure de l'avancement du projet.*
