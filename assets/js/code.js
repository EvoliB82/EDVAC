/**
 * Je détecte la page sur laquelle se trouve l'utilisateur
 * pour mettre en évidence le lien correspondant dans la navigation.
 */
function initNavigation() {
    // Je récupère le chemin de la page actuelle
    const page = window.location.pathname;
    let actuelle;

    if (page === "/index.html" || page === "/") {
        actuelle = document.querySelector('a[href="/index.html"]');
    }

    else if (page === "/cycle.html") {
        actuelle = document.querySelector('a[href="/cycle.html"]');
    }

    else if (page === "/composants.html") {
        actuelle = document.querySelector('a[href="/composants.html"]');
    }

    else if (page === "/materiel.html") {
        actuelle = document.querySelector('a[href="/materiel.html"]');
    }

    else if (page.endsWith("/simulator/simulator.html")) {
        actuelle = document.querySelector('a[href="simulator.html"]');
    }

    else {
        console.log("Page non détectée");
    }

    // J'ajoute la classe active au lien correspondant à la page actuelle
    if (actuelle) {
        actuelle.classList.add("active");
    }
}

/**
 * Je récupère le thème enregistré et je permets de passer
 * du mode clair au mode sombre avec le bouton prévu.
 */
function initTheme() {
    // Je récupère le bouton permettant de changer de thème
    const mode = document.querySelector("#theme-toggle");

    if (mode) {
        // Je récupère le dernier thème choisi par l'utilisateur
        const themeSave = localStorage.getItem("theme");

        // Je vérifie si le mode sombre était activé précédemment
        if (themeSave === "dark") {
            document.documentElement.classList.add("dark-theme");
            mode.textContent = "☀️";
        }

        else {
            document.documentElement.classList.remove("dark-theme");
            mode.textContent = "🌙";
        }

        // Je change le thème lorsque l'utilisateur clique sur le bouton
        mode.addEventListener("click", () => {

            // Je vérifie si le mode sombre est actuellement activé
            if (document.documentElement.classList.contains("dark-theme")) {
                document.documentElement.classList.remove("dark-theme");
                mode.textContent = "🌙";

                // Je sauvegarde le mode clair dans le stockage local
                localStorage.setItem("theme", "light");
            }

            else {
                document.documentElement.classList.add("dark-theme");
                mode.textContent = "☀️";

                // Je sauvegarde le mode sombre dans le stockage local
                localStorage.setItem("theme", "dark");
            }
        });
    }
}

/**
 * J'initialise les fonctionnalités communes à toutes les pages.
 */
function init() {
    initNavigation();
    initTheme();
}

// J'attends que le document HTML soit entièrement chargé avant de lancer l'initialisation
document.addEventListener("DOMContentLoaded", () => {
    init();
});