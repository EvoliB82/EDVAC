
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




function displayComponent(componentId) {
    const component = COMPONENTS[componentId];

    if (!component) {
        console.warn(`Composant inconnu : ${componentId}`);
        return;
    }

    const panel = document.querySelector("#component-info");
   

    if (!panel) {
        console.warn("Panneau d'information introuvable.");
        return;
    }

    const title = panel.querySelector("h3");
    const description = panel.querySelector(".description");
    const role = panel.querySelector(".role");

    if (!title || !description || !role) {
        console.warn("Titre, description ou role introuvable");
        return;
    }

    title.textContent = component.name;
    description.textContent = component.description;
    role.textContent = component.role;
}


function initComponents() {
    const panel = document.querySelector("#component-info");

    if (!panel) {
        console.warn("Panneau d'information introuvable.");
        return;
    }

    const title = panel.querySelector("h3");
    const description = panel.querySelector(".description");
    const role = panel.querySelector(".role");

    if (!title || !description || !role) {
        console.warn("Titre, descrption ou role introuvable");
        return;
    }

    panel.querySelector("h3").textContent = "Découvrez les composants";
    panel.querySelector(".description").textContent = "Sélectionnez un composant pour découvrir son fonctionnement";
    panel.querySelector(".role").textContent = "";
    
    const components = document.querySelectorAll(".component");

    components.forEach((component) => {
        component.addEventListener("click", () => {
            components.forEach((element) => {
                element.classList.remove("selected")
            });
            component.classList.add("selected")
            displayComponent(component.id);
        })
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initComponents();
});
