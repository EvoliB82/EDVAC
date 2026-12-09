function initNavigation() {
    const page = window.location.pathname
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

    else {
        console.log("Page non détectée");
    }
    if (actuelle) {
        actuelle.classList.add("active");
    }
}

function initTheme() {
    const mode = document.querySelector("#theme-toggle");
    mode.addEventListener("click", () => {
        if (document.documentElement.classList.contains("dark-theme")) {
            document.documentElement.classList.remove("dark-theme");
            mode.textContent = "🌙";
            localStorage.setItem("theme", "blinding");
        }
        else {
            document.documentElement.classList.add("dark-theme");
            mode.textContent = "☀️";
            localStorage.setItem("theme", "dark");
        }
    });
    const themeSave = localStorage.getItem("theme");
}

function init() {
    initNavigation();
}

document.addEventListener("DOMContentLoaded", () => {
    init();
});
