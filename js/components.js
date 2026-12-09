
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

    panel.querySelector("h3").textContent = component.name;
    panel.querySelector(".description").textContent = component.description;
    panel.querySelector(".role").textContent = component.role;
}
