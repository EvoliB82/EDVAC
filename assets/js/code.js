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

    else if (page.endsWith("/simulator/simulator.html")) {
        actuelle = document.querySelector('a[href="simulator.html"]');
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
    if (mode) {
        const themeSave = localStorage.getItem("theme");
        if (themeSave === "dark") {
            document.documentElement.classList.add("dark-theme");
            mode.textContent = "☀️";
        }
        else {
            document.documentElement.classList.remove("dark-theme");
            mode.textContent = "🌙"; 
        }
    mode.addEventListener("click", () => {
        if (document.documentElement.classList.contains("dark-theme")) {
            document.documentElement.classList.remove("dark-theme");
            mode.textContent = "🌙";
            localStorage.setItem("theme", "light");
        }
        else {
            document.documentElement.classList.add("dark-theme");
            mode.textContent = "☀️";
            localStorage.setItem("theme", "dark");
        }
    });
    }
 }

function init() {
    initNavigation();
    initTheme();
}

document.addEventListener("DOMContentLoaded", () => {
    init();
});
