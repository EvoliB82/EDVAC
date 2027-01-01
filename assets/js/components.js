// Je regroupe les informations de tous les composants dans un objet
// Chaque composant possède un nom, une description et un rôle
const COMPONENTS = {
    "alu": {
        name: "Unité arithmétique et logique (UAL)",
        description: "Effectue les opérations arithmétiques (addition, soustraction...) et logiques (ET, OU, NON...).",
        role: "Elle réalise les calculs et les comparaisons nécessaires à l'exécution des instructions."
    },

    "control-unit": {
        name: "Unité de contrôle",
        description: "Elle dirige et coordonne le fonctionnement du processeur.",
        role: "Elle décode les instructions et envoie les signaux de commande aux autres composants."
    },

    "acc": {
        name: "Accumulateur (ACC)",
        description: "Registre interne du processeur utilisé pour stocker temporairement les résultats des opérations.",
        role: "Il conserve notamment les résultats produits par l'UAL."
    },

    "pc": {
        name: "Compteur ordinal (PC)",
        description: "Registre contenant l'adresse de la prochaine instruction à lire en mémoire.",
        role: "Il permet au processeur de suivre l'ordre d'exécution du programme."
    },

    "ir": {
        name: "Registre d'instruction (IR)",
        description: "Registre qui contient l'instruction actuellement en cours de traitement.",
        role: "Il conserve l'instruction récupérée en mémoire pendant son décodage et son exécution."
    },

    "memory": {
        name: "Mémoire centrale",
        description: "Elle contient les instructions des programmes ainsi que les données utilisées.",
        role: "Elle permet au processeur de lire et d'écrire des informations."
    },

    "data-bus": {
        name: "Bus de données",
        description: "Ensemble de lignes permettant de transporter les données entre les composants.",
        role: "Il transporte les valeurs échangées entre le processeur, la mémoire et les périphériques."
    },

    "address-bus": {
        name: "Bus d'adresses",
        description: "Ensemble de lignes permettant de transmettre les adresses des cases mémoire ou des périphériques.",
        role: "Il indique où les données doivent être lues ou écrites."
    },

    "control-bus": {
        name: "Bus de contrôle",
        description: "Ensemble de lignes transportant les signaux de commande et de synchronisation.",
        role: "Il permet notamment de signaler une lecture ou une écriture en mémoire."
    },

    "input-output": {
        name: "Entrées / sorties",
        description: "Ensemble des dispositifs permettant à l'ordinateur de communiquer avec l'extérieur.",
        role: "Les entrées transmettent des informations à l'ordinateur ; les sorties restituent les résultats."
    },

    "motherboard": {
        name: "Carte mère",
        description: "Circuit imprimé principal de l'ordinateur sur lequel sont connectés les différents composants.",
        role: "Elle assure les connexions et les échanges de données entre les composants matériels."
    },

    "cpu": {
        name: "Processeur (CPU)",
        description: "Composant qui exécute les instructions des programmes et effectue les traitements.",
        role: "Il interprète et exécute les instructions en coordonnant les opérations de l'ordinateur."
    },

    "ram": {
        name: "Mémoire vive (RAM)",
        description: "Mémoire rapide et volatile qui conserve temporairement les programmes et données en cours d'utilisation.",
        role: "Elle fournit rapidement au processeur les données et instructions nécessaires aux traitements."
    },

    "storage": {
        name: "Stockage (SSD / HDD)",
        description: "Dispositif permettant de conserver durablement les fichiers, les programmes et le système d'exploitation.",
        role: "Il sauvegarde les données même lorsque l'ordinateur est éteint."
    },

    "gpu": {
        name: "Carte graphique (GPU)",
        description: "Composant spécialisé dans le traitement des données graphiques et des calculs parallèles.",
        role: "Elle produit les images destinées à être affichées à l'écran."
    },

    "psu": {
        name: "Bloc d'alimentation",
        description: "Composant qui transforme le courant électrique du secteur en tensions adaptées aux composants de l'ordinateur.",
        role: "Il fournit l'énergie électrique nécessaire au fonctionnement de la machine."
    },

    "cooling": {
        name: "Système de refroidissement",
        description: "Ensemble des dispositifs permettant d'évacuer la chaleur produite par les composants.",
        role: "Il maintient les composants à une température de fonctionnement adaptée."
    },

    "optical-drive": {
        name: "Lecteur optique",
        description: "Périphérique capable de lire et parfois de graver des disques optiques comme les CD, DVD et Blu-ray.",
        role: "Il permet d'accéder aux données enregistrées sur des supports optiques."
    },

    "expansion-card": {
        name: "Carte d'extension",
        description: "Carte électronique ajoutée à la carte mère pour apporter de nouvelles fonctionnalités à l'ordinateur.",
        role: "Elle permet notamment d'ajouter des capacités réseau, audio ou graphiques."
    },

    "monitor": {
        name: "Écran",
        description: "Périphérique de sortie qui affiche les informations visuelles produites par l'ordinateur.",
        role: "Il permet à l'utilisateur de visualiser les résultats des traitements."
    },

    "keyboard": {
        name: "Clavier",
        description: "Périphérique d'entrée composé de touches permettant de saisir du texte et des commandes.",
        role: "Il transmet les saisies de l'utilisateur à l'ordinateur."
    },

    "mouse": {
        name: "Souris",
        description: "Périphérique de pointage permettant de déplacer un curseur et d'effectuer des actions à l'écran.",
        role: "Elle transmet les mouvements et les clics de l'utilisateur à l'ordinateur."
    }
};

/**
 * J'affiche les informations du composant sélectionné.
 * Je récupère son nom, sa description et son rôle pour les afficher dans le panneau.
 */
function displayComponent(componentId) {
    // Je récupère les informations correspondant à l'identifiant du composant
    const component = COMPONENTS[componentId];

    // Je vérifie que le composant existe dans mon objet
    if (!component) {
        console.warn(`Composant inconnu : ${componentId}`);
        return;
    }

    // Je récupère le panneau destiné à afficher les informations
    const panel = document.querySelector("#component-info");

    if (!panel) {
        console.warn("Panneau d'information introuvable.");
        return;
    }

    // Je récupère les éléments HTML qui afficheront les informations
    const title = panel.querySelector("h3");
    const description = panel.querySelector(".description");
    const role = panel.querySelector(".role");

    // Je vérifie que tous les éléments nécessaires sont présents
    if (!title || !description || !role) {
        console.warn("Titre, description ou role introuvable");
        return;
    }

    // J'affiche les informations du composant sélectionné
    title.textContent = component.name;
    description.textContent = component.description;
    role.textContent = component.role;
}

/**
 * J'initialise le système de sélection des composants.
 * Je prépare le panneau d'information et j'ajoute un événement à chaque composant.
 */
function initComponents() {
    // Je récupère le panneau d'information
    const panel = document.querySelector("#component-info");

    if (!panel) {
        console.warn("Panneau d'information introuvable.");
        return;
    }

    // Je récupère les éléments qui afficheront les informations
    const title = panel.querySelector("h3");
    const description = panel.querySelector(".description");
    const role = panel.querySelector(".role");

    // Je vérifie que les éléments nécessaires sont présents
    if (!title || !description || !role) {
        console.warn("Titre, descrption ou role introuvable");
        return;
    }

    // Je définis le contenu initial du panneau avant toute sélection
    panel.querySelector("h3").textContent = "Découvrez les composants";
    panel.querySelector(".description").textContent = "Sélectionnez un composant pour découvrir son fonctionnement";
    panel.querySelector(".role").textContent = "";

    // Je récupère tous les composants présents sur la page
    const components = document.querySelectorAll(".component");

    // J'ajoute un événement de clic à chaque composant
    components.forEach((component) => {
        component.addEventListener("click", () => {

            // Je retire la sélection précédente de tous les composants
            components.forEach((element) => {
                element.classList.remove("selected");
            });

            // Je sélectionne le composant sur lequel l'utilisateur vient de cliquer
            component.classList.add("selected");

            // J'affiche les informations correspondant à ce composant
            displayComponent(component.id);
        });
    });
}

// J'attends que le document HTML soit entièrement chargé avant d'initialiser les composants
document.addEventListener("DOMContentLoaded", () => {
    initComponents();
});