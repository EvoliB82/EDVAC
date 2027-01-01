// Je définis l'étape actuelle du cycle d'instruction
let currentStep = "fetch";

// Je initialise les registres du processeur
let pc = 0;
let ir = null;
let acc = 0;

// Je stocke l'état actuel de l'exécution
let isRunning = false;
let decodedInstruction = null;
let timer = null;

// Je crée une mémoire de 16 cases initialisées à 0
let memory = Array(16).fill(0);

// Je charge le programme initial dans la mémoire
memory[0] = "LOAD 10";
memory[1] = "ADD 11";
memory[2] = "STORE 12";
memory[3] = "HALT";

// Je stocke les valeurs utilisées par le programme
memory[10] = 5;
memory[11] = 3;

// Je conserve une copie de la mémoire initiale pour pouvoir la restaurer
let initialMemory = [...memory];

/**
 * Je fais avancer le processeur d'une étape dans son cycle d'instruction.
 * Je passe successivement par Fetch, Decode et Execute.
 */
function nextStep() {
    // Je vérifie que le processeur est en cours d'exécution
    if (!isRunning) {
        return;
    }

    // Je récupère l'instruction en mémoire
    if (currentStep === "fetch") {
        fetchCommand();

        if (isRunning) {
            currentStep = "decode";
        }

        // J'actualise l'affichage après la récupération
        updateDisplay();

        if (!isRunning) {
            return;
        }
    }

    // Je décode l'instruction récupérée
    else if (currentStep === "decode") {
        decodedInstruction = decodeCommand(ir);

        if (isRunning) {
            currentStep = "execute";
        }

        // J'actualise l'affichage après le décodage
        updateDisplay();

        if (!isRunning) {
            return;
        }
    }

    // J'exécute l'instruction décodée
    else if (currentStep === "execute") {
        executeCommand(decodedInstruction);

        if (isRunning) {
            currentStep = "fetch";
        }

        // J'actualise l'affichage après l'exécution
        updateDisplay();

        if (!isRunning) {
            return;
        }
    }
}

/**
 * Je récupère l'instruction située à l'adresse indiquée par le PC.
 * J'incrémente ensuite le PC pour préparer la prochaine lecture.
 */
function fetchCommand() {
    // Je vérifie que le PC correspond à une adresse mémoire valide
    if ((pc >= 0) && (pc < memory.length)) {
        ir = memory[pc];
        pc++;
    }
    else {
        // J'arrête le processeur si je dépasse les limites de la mémoire
        isRunning = false;
        pauseAuto();
        currentStep = "halted";
        return;
    }
}

/**
 * Je décode l'instruction récupérée dans le registre IR.
 * Je vérifie sa syntaxe avant de retourner ses différentes parties.
 */
function decodeCommand(str) {
    // Je vérifie que l'instruction est bien une chaîne de caractères
    if (!(typeof str === "string")) {
        pauseAuto();
        console.warn("L'instruction doit être une chaîne de caractères.");
        isRunning = false;
        return;
    }

    // Je sépare l'opération et son éventuel opérande
    const tableau = str.trim().split(/\s+/);

    // Je vérifie que l'instruction respecte la syntaxe attendue
    if (
        (tableau.length === 2 &&
        ["LOAD", "ADD", "STORE"].includes(tableau[0]) &&
        (Number.isFinite(Number(tableau[1])) && Number.isInteger(Number(tableau[1]))))
        ||
        (tableau.length === 1 && tableau[0] === "HALT")
    ) {
        return tableau;
    }
    else {
        console.warn("Instruction décodée ivalide. Elle doit contenir deux termes l'operation et l'operande");
        isRunning = false;
        pauseAuto();
        return;
    }
}

/**
 * J'exécute l'instruction après son décodage.
 * Je modifie les registres ou la mémoire selon l'opération demandée.
 */
function executeCommand(instruction) {
    // Je vérifie que l'instruction décodée est bien un tableau
    if (!(Array.isArray(instruction)) || instruction.length < 1) {
        pauseAuto();
        isRunning = false;
        return;
    }

    // Je récupère l'opération et son opérande
    const operation = instruction[0];
    const operande = Number(instruction[1]);

    // J'arrête le processeur si l'instruction est HALT
    if (operation === "HALT") {
        isRunning = false;
        currentStep = "halted";
        pauseAuto();
        return;
    }

    // Je vérifie que l'opérande correspond à une adresse mémoire valide
    else if (
        !(Number.isFinite(operande) && Number.isInteger(operande))
        ||
        operande < 0
        ||
        operande >= memory.length
    ) {
        console.warn("Opérande invalide : ", operande);
        isRunning = false;
        pauseAuto();
        return;
    }

    // Je réalise l'opération correspondant à l'instruction
    switch (operation) {
        case "LOAD":
            // Je vérifie que la donnée en mémoire est un entier valide
            if (
                !(Number.isFinite(memory[operande])
                &&
                Number.isInteger(memory[operande]))
            ) {
                console.warn("La donnée en mémoire n'est pas un nombre entier valide.");
                isRunning = false;
                pauseAuto();
                return;
            }

            // Je charge dans ACC la valeur située à l'adresse indiquée
            acc = memory[operande];
            break;

        case "ADD":
            // Je vérifie que la donnée en mémoire est un entier valide
            if (
                !(Number.isFinite(memory[operande])
                &&
                Number.isInteger(memory[operande]))
            ) {
                console.warn("La donnée en mémoire n'est pas un nombre entier valide.");
                isRunning = false;
                pauseAuto();
                return;
            }

            // J'ajoute la valeur en mémoire à celle de l'accumulateur
            acc = acc + memory[operande];
            break;

        case "STORE":
            // Je stocke la valeur de l'accumulateur à l'adresse indiquée
            memory[operande] = acc;
            break;

        default:
            // Je signale une opération qui n'est pas reconnue
            console.warn("Operation inconnue : ", operation);
            isRunning = false;
            pauseAuto();
    }
}

/**
 * Je démarre le cycle d'instruction.
 * Je vérifie d'abord que le processeur n'est pas déjà en fonctionnement.
 */
function startCycle() {
    if (isRunning) {
        return;
    }

    isRunning = true;
}

/**
 * Je lance l'exécution automatique du cycle.
 * J'utilise un intervalle pour enchaîner les étapes toutes les secondes.
 */
function startAuto() {
    if (!timer && isRunning) {
        timer = setInterval(nextStep, 1000);
    }
}

/**
 * J'arrête l'exécution automatique en supprimant l'intervalle.
 */
function pauseAuto() {
    clearInterval(timer);
    timer = null;
}

/**
 * Je réinitialise entièrement le processeur et restaure la mémoire initiale.
 * Je remets les registres et l'étape du cycle à leurs valeurs de départ.
 */
function resetCycle() {
    // J'arrête l'exécution automatique si elle est en cours
    if (timer) {
        clearInterval(timer);
    }

    timer = null;

    // Je réinitialise l'étape du cycle et l'état du processeur
    currentStep = "fetch";
    isRunning = false;

    // Je remets les registres à leurs valeurs initiales
    pc = 0;
    ir = null;
    acc = 0;
    decodedInstruction = null;

    // Je restaure le contenu initial de la mémoire
    memory.splice(0, initialMemory.length, ...initialMemory);

    updateDisplay();
}

/**
 * J'actualise les informations affichées sur le processeur.
 * Je mets également en évidence l'étape actuelle et j'affiche la mémoire.
 */
function updateDisplay() {
    // Je récupère les éléments HTML qui affichent les registres
    const currentStepDisplay = document.getElementById("current-step");
    const pcDisplay = document.getElementById("pc-display");
    const irDisplay = document.getElementById("ir-display");
    const accDisplay = document.getElementById("acc-display");

    // J'affiche l'étape actuelle du cycle
    if (currentStepDisplay) {
        currentStepDisplay.textContent = currentStep;
    }

    // J'affiche la valeur du compteur ordinal
    if (pcDisplay) {
        pcDisplay.textContent = pc;
    }

    // J'affiche l'instruction actuelle ou un tiret si elle est vide
    if (irDisplay) {
        irDisplay.textContent = ir ?? "—";
    }

    // J'affiche la valeur de l'accumulateur
    if (accDisplay) {
        accDisplay.textContent = acc;
    }

    // Je récupère les éléments correspondant aux trois phases du cycle
    const phases = {
        fetch: document.getElementById("fetch-step"),
        decode: document.getElementById("decode-step"),
        execute: document.getElementById("execute-step")
    };

    // Je mets en évidence la phase actuellement exécutée
    Object.entries(phases).forEach(([phase, element]) => {
        if (element) {
            element.classList.toggle(
                "current-phase",
                currentStep === phase
            );
        }
    });

    // J'actualise l'affichage de la mémoire
    renderMemory();
}

/**
 * Je génère le tableau représentant la mémoire.
 * Je crée une ligne par adresse et je permets de modifier son contenu.
 */
function renderMemory() {
    // Je récupère la zone HTML destinée à afficher la mémoire
    const container = document.getElementById("memory-display");

    // Je vérifie que cette zone existe avant de continuer
    if (!container) {
        console.warn("Zone d'affichage de la mémoire introuvable.");
        return;
    }

    // Je crée le tableau et son en-tête
    const table = document.createElement("table");
    table.classList.add("memory-table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    // Je crée les deux colonnes du tableau
    const addressHeader = document.createElement("th");
    addressHeader.textContent = "Adresse";

    const valueHeader = document.createElement("th");
    valueHeader.textContent = "Contenu";

    headerRow.append(addressHeader, valueHeader);
    thead.appendChild(headerRow);

    // Je crée le corps du tableau
    const tbody = document.createElement("tbody");

    // Je parcours chaque case de la mémoire pour créer sa ligne
    memory.forEach((value, index) => {
        const row = document.createElement("tr");

        // Je crée une cellule contenant l'adresse mémoire
        const addressCell = document.createElement("td");
        addressCell.textContent = index;

        // Je crée une cellule contenant un champ de modification
        const valueCell = document.createElement("td");
        const input = document.createElement("input");

        input.type = "text";
        input.classList.add("memory-cell-input");
        input.value = value ?? "";

        // Je désactive la modification de la mémoire pendant l'exécution
        input.disabled = isRunning;

        input.setAttribute("aria-label", `Contenu de la case mémoire ${index}`);

        // Je mets à jour la mémoire lorsque le contenu du champ est modifié
        input.addEventListener("change", () => {
            if (isRunning) {
                return;
            }

            const newValue = input.value.trim();

            // Je stocke une chaîne vide si le champ ne contient rien
            if (newValue === "") {
                memory[index] = "";
            }

            // Je convertis la valeur en nombre si elle est entière
            else if (Number.isInteger(Number(newValue))) {
                memory[index] = Number(newValue);
            }

            // Je conserve la valeur sous forme de texte dans les autres cas
            else {
                memory[index] = newValue;
            }

            // Je régénère le tableau pour afficher la nouvelle valeur
            renderMemory();
        });

        valueCell.appendChild(input);
        row.append(addressCell, valueCell);
        tbody.appendChild(row);
    });

    // J'assemble le tableau puis je remplace son ancien contenu
    table.append(thead, tbody);
    container.replaceChildren(table);
}

// J'attends que le document HTML soit entièrement chargé avant d'initialiser les événements
document.addEventListener("DOMContentLoaded", () => {

    // Je récupère les différents boutons de contrôle du simulateur
    const startButton = document.getElementById("start-button");
    const nextButton = document.getElementById("next-button");
    const autoButton = document.getElementById("auto-button");
    const pauseButton = document.getElementById("pause-button");
    const resetButton = document.getElementById("reset-button");

    // Je démarre le cycle lorsque l'utilisateur clique sur le bouton correspondant
    if (startButton) {
        startButton.addEventListener("click", () => {
            if (currentStep === "halted") {
                return;
            }

            startCycle();
            updateDisplay();
        });
    }

    // Je passe à l'étape suivante lorsque l'utilisateur clique sur le bouton correspondant
    if (nextButton) {
        nextButton.addEventListener("click", () => {
            if (timer || currentStep === "halted") {
                return;
            }

            // Je démarre le cycle si le processeur est encore arrêté
            if (!isRunning) {
                startCycle();
            }

            nextStep();
        });
    }

    // Je lance l'exécution automatique lorsque l'utilisateur clique sur le bouton correspondant
    if (autoButton) {
        autoButton.addEventListener("click", () => {
            if (currentStep === "halted") {
                return;
            }

            startCycle();
            startAuto();
            updateDisplay();
        });
    }

    // Je mets en pause l'exécution automatique
    if (pauseButton) {
        pauseButton.addEventListener("click", () => {
            pauseAuto();
        });
    }

    // Je réinitialise le simulateur lorsque l'utilisateur clique sur le bouton correspondant
    if (resetButton) {
        resetButton.addEventListener("click", () => {
            resetCycle();
        });
    }

    // J'initialise l'affichage du processeur et de sa mémoire
    updateDisplay();
    renderMemory();
});