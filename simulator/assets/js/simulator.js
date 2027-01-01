import { cpu } from "./engine.js";

// J'attends que le document HTML soit entièrement chargé avant de lancer le simulateur.
document.addEventListener("DOMContentLoaded", () => {
    initSimulator();
});

// Je définis les fréquences initiales du processeur et du chargement de la mémoire.
let cpuFrequency = 1;
let executionInterval = null;
let loadingFrequency = 1;

// Je récupère les éléments HTML qui seront utilisés dans le programme.
const programStatus = document.querySelector("#program-status");
const programFileInput = document.querySelector("#program-file");


/*
    Cette fonction permet d'initialiser le simulateur.
    Je récupère les différents boutons et éléments HTML puis je leur associe
    les fonctions qui permettent de contrôler le processeur.
*/
function initSimulator() {
    const runButton = document.querySelector("#run");
    const pauseButton = document.querySelector("#pause");
    const stopButton = document.querySelector("#stop");
    const stepButton = document.querySelector("#step");
    const clearMemoryButton = document.querySelector("#clear-memory");
    const loadProgramButton = document.querySelector("#load-program");
    const cpuFrequencyInput = document.querySelector("#cpu-frequency");
    const loadingFrequencyInput = document.querySelector("#loading-frequency");

    // J'associe chaque bouton à sa fonction.
    runButton.addEventListener("click", run);
    pauseButton.addEventListener("click", pause);
    stopButton.addEventListener("click", stop);
    stepButton.addEventListener("click", step);
    clearMemoryButton.addEventListener("click", clearMemory);
    loadProgramButton.addEventListener("click", loadProgram);
    programFileInput.addEventListener("change", loadTextFile);

    // Je récupère les nouvelles fréquences choisies par l'utilisateur.
    cpuFrequencyInput.addEventListener("change", () => {
        cpuFrequency = Number(cpuFrequencyInput.value);
    });

    loadingFrequencyInput.addEventListener("change", () => {
        loadingFrequency = Number(loadingFrequencyInput.value);
    });

    // J'actualise l'interface et j'initialise l'affichage de la mémoire.
    updateUI();
    initMemoryDisplay();
}


/*
    Cette fonction permet de démarrer l'exécution du processeur.
    J'utilise setInterval pour exécuter une instruction à intervalles réguliers,
    selon la fréquence choisie par l'utilisateur.
*/
function run() {

    // Je vérifie que le processeur n'est pas déjà en cours d'exécution.
    if (cpu.state.isRunning) {
        return false;
    }

    // J'indique que le processeur est en fonctionnement.
    cpu.state.isRunning = true;
    updateUI();
    updateMemoryUI();

    // J'exécute une instruction à chaque intervalle de temps.
    executionInterval = setInterval(() => {
        const runSuccess = cpu.step();

        // J'arrête l'exécution si le processeur rencontre une erreur ou s'il est arrêté.
        if (!runSuccess || !cpu.state.isRunning) {
            clearInterval(executionInterval);
            executionInterval = null;
            cpu.state.isRunning = false;
        }

        // J'actualise l'affichage après chaque instruction.
        updateUI();
        updateMemoryUI();

    }, 1000 / cpuFrequency);
}


/*
    Cette fonction permet de mettre le processeur en pause.
    Contrairement à stop(), elle ne réinitialise pas les registres.
*/
function pause() {

    // J'arrête l'intervalle d'exécution s'il existe.
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    // J'indique que le processeur n'est plus en fonctionnement.
    cpu.state.isRunning = false;

    updateUI();
    updateMemoryUI();
}


/*
    Cette fonction permet d'arrêter complètement le processeur.
    Je réinitialise ses registres sans effacer le contenu de la RAM.
*/
function stop() {

    // J'arrête l'exécution automatique si elle est en cours.
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    // J'appelle la fonction reset du processeur.
    cpu.reset();

    updateUI();
    updateMemoryUI();
}


/*
    Cette fonction permet d'exécuter une seule instruction.
    Elle est particulièrement utile pour observer le cycle Fetch / Decode / Execute.
*/
function step() {

    // Si le processeur fonctionne automatiquement, je le mets d'abord en pause.
    if (executionInterval !== null) {
        pause();
    }

    // J'exécute une seule instruction.
    cpu.step();

    updateUI();
    updateMemoryUI();
}


/*
    Cette fonction permet d'effacer entièrement la mémoire.
    Je commence par arrêter le processeur afin d'éviter toute modification pendant l'effacement.
*/
function clearMemory() {

    // J'arrête et je réinitialise le processeur.
    stop();

    // J'efface le contenu de la RAM.
    cpu.clearMemory();

    updateUI();
    updateMemoryUI();
}


/*
    Cette fonction permet d'actualiser les informations affichées sur le processeur.
    Je récupère les valeurs des registres PC, IR et ACC ainsi que l'état du CPU.
*/
function updateUI() {
    const pcValue = document.querySelector("#pc-value");
    const irValue = document.querySelector("#ir-value");
    const accValue = document.querySelector("#acc-value");
    const cpuStatus = document.querySelector("#cpu-status");

    // Je définis les valeurs affichées par défaut.
    let irValueDisplayed = "--";
    let stateValueDisplayed = "Stopped";

    // Si le registre IR contient une instruction, je récupère sa valeur.
    if (cpu.registers.ir !== null) {
        irValueDisplayed = cpu.registers.ir;
    }

    // Je vérifie si le processeur est en cours d'exécution.
    if (cpu.state.isRunning) {
        stateValueDisplayed = "Running";
    }

    // J'actualise les informations affichées dans l'interface.
    pcValue.textContent = `PC : ${cpu.registers.pc}`;
    irValue.textContent = `IR : ${irValueDisplayed}`;
    accValue.textContent = `ACC : ${cpu.registers.acc}`;
    cpuStatus.textContent = `CPU state : ${stateValueDisplayed}`;
}


/*
    Cette fonction permet de compiler un programme écrit en assembleur.
    Je transforme les instructions en code machine puis je charge ces derniers
    progressivement dans la mémoire du processeur.
*/
function loadProgram() {
    const programInput = document.querySelector("#program-input");

    // Je récupère le programme écrit dans la zone de texte.
    const program = programInput.value;

    let machineCode = [];
    let line = 1;

    // Je définis les codes machine correspondant aux différentes instructions.
    const opcodes = {
        LOAD: 1,
        ADD: 2,
        STORE: 3,
        LOADI: 4,
        HALT: 255
    };

    // Je sépare le programme en différentes lignes.
    let program1 = program.trim();
    let program2 = program1.split("\n");

    // Je retire les lignes vides du programme.
    let program3 = program2.filter(element => {
        return element.trim() !== "";
    });

    // Je parcours chaque instruction afin de la convertir en code machine.
    for (const instruction of program3) {

        // Je sépare le nom de l'instruction et son opérande.
        let parts = instruction.trim().split(/\s+/);
        let operation = parts[0];

        // Je traite séparément l'instruction HALT puisqu'elle ne possède pas d'opérande.
        if (operation === "HALT") {

            // Je vérifie qu'aucun opérande n'a été ajouté à HALT.
            if (parts.length !== 1) {
                programStatus.textContent = `ERROR line ${line}: HALT n'attend pas d'opérande`;
                return false;
            }

            // J'ajoute le code machine correspondant à HALT.
            machineCode.push(255);
            line++;
            continue;
        }

        let operande = parts[1];

        // Je vérifie que l'instruction existe dans le jeu d'instructions du VN-8.
        if (opcodes[operation] === undefined) {
            programStatus.textContent = `ERROR line ${line}: instruction inconnue`;
            return false;
        }

        // Je vérifie que l'opérande est un entier compris entre 0 et 255.
        // Je vérifie également que l'instruction possède bien un seul opérande.
        if (
            !Number.isInteger(Number(operande)) ||
            Number(operande) < 0 ||
            Number(operande) > 255 ||
            parts.length !== 2
        ) {
            programStatus.textContent = `ERROR line ${line}: opérande invalide`;
            return false;
        }

        // J'ajoute le code de l'instruction puis la valeur de son opérande.
        machineCode.push(opcodes[operation]);
        machineCode.push(Number(operande));

        line++;
    }

    // Je vérifie que le programme ne dépasse pas la capacité de la RAM.
    if (machineCode.length > cpu.memory.length) {
        programStatus.textContent = "Programme trop volumineux pour la RAM (256 octets maximum).";
        return false;
    }

    // J'arrête l'exécution précédente si elle est encore en cours.
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    // Je réinitialise le processeur et j'efface l'ancienne mémoire.
    cpu.reset();
    cpu.clearMemory();

    // Je commence le chargement du programme à la première adresse mémoire.
    let i = 0;

    // Je charge les octets un par un selon la fréquence choisie.
    const loadingInterval = setInterval(() => {
        cpu.memory[i] = machineCode[i];
        updateMemoryUI();

        i++;

        // Lorsque tous les octets ont été chargés, j'arrête le chargement.
        if (i >= machineCode.length) {
            clearInterval(loadingInterval);
            programStatus.textContent = "Programme chargé en mémoire.";
            updateUI();
        }

    }, 1000 / loadingFrequency);

    programStatus.textContent = "Code compilé sans erreur.";

    updateUI();
    updateMemoryUI();

    // Je déplace automatiquement la page vers la mémoire afin de suivre le chargement.
    document.querySelector("#memory").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    return true;
}


/*
    Cette fonction permet d'importer un programme assembleur depuis un fichier .txt.
    J'utilise FileReader pour lire le contenu du fichier et le placer dans la zone de texte.
*/
function loadTextFile(event) {

    // Je récupère le fichier sélectionné par l'utilisateur.
    const file = event.target.files[0];

    // Je vérifie qu'un fichier a bien été sélectionné.
    if (!file) {
        return;
    }

    // Je vérifie que le fichier possède bien l'extension .txt.
    if (!file.name.toLowerCase().endsWith(".txt")) {
        programStatus.textContent = "Veuillez sélectionner un fichier .txt";
        return;
    }

    // Je crée un lecteur de fichier.
    const reader = new FileReader();

    // Lorsque la lecture est terminée, je récupère son contenu.
    reader.onload = () => {
        document.querySelector("#program-input").value = reader.result;
        programStatus.textContent = `Fichier ${file.name} importé.`;

        // Je réinitialise le champ de sélection pour pouvoir importer à nouveau le même fichier.
        event.target.value = "";
    };

    // Je signale une erreur si le fichier n'a pas pu être lu.
    reader.onerror = () => {
        programStatus.textContent = "Erreur lors de la lecture du fichier.";
    };

    // Je lance la lecture du fichier sous forme de texte.
    reader.readAsText(file);
}


/*
    Cette fonction permet de créer l'affichage de la mémoire RAM.
    Je génère automatiquement une cellule HTML pour chaque adresse mémoire.
    Chaque cellule contient son adresse et un champ permettant de modifier sa valeur.
*/
function initMemoryDisplay() {
    const memoryDisplay = document.querySelector("#memory-display");

    // Je parcours toutes les adresses disponibles dans la mémoire.
    for (let i = 0; i < cpu.memory.length; i++) {

        // Je crée une nouvelle cellule pour représenter une adresse mémoire.
        const cell = document.createElement("div");
        cell.classList.add("memory-cell");

        // Je crée l'affichage de l'adresse en hexadécimal.
        const address = document.createElement("span");
        address.classList.add("memory-address");
        address.textContent = i.toString(16).toUpperCase().padStart(2, "0");

        // Je crée un champ numérique pour afficher et modifier la valeur stockée.
        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = "255";
        input.value = cpu.memory[i];
        input.dataset.address = i;
        input.setAttribute("aria-label", `Valeur à l'adresse ${i}`);

        // Lorsque l'utilisateur modifie une valeur, je vérifie qu'elle est valide.
        input.addEventListener("change", () => {
            const value = Number(input.value);

            // Si la valeur est un entier compris entre 0 et 255, je l'enregistre dans la RAM.
            if (Number.isInteger(value) && value >= 0 && value <= 255) {
                cpu.memory[i] = value;
            } else {

                // Sinon, je restaure l'ancienne valeur.
                input.value = cpu.memory[i];
            }
        });

        // J'ajoute l'adresse et le champ numérique dans la cellule.
        cell.append(address, input);

        // J'ajoute la cellule à l'affichage de la mémoire.
        memoryDisplay.appendChild(cell);
    }
}


/*
    Cette fonction permet d'actualiser visuellement la RAM.
    Je synchronise les valeurs affichées avec le contenu réel de la mémoire
    et je mets en évidence l'adresse actuellement pointée par le registre PC.
*/
function updateMemoryUI() {

    // Je récupère toutes les cellules représentant les adresses mémoire.
    const cells = document.querySelectorAll(".memory-cell");

    // Je parcours chaque cellule de la mémoire.
    cells.forEach((cell, i) => {
        const input = cell.querySelector("input");

        // Je mets à jour la valeur affichée, sauf si l'utilisateur est en train de modifier ce champ.
        if (document.activeElement !== input) {
            input.value = cpu.memory[i];
        }

        // Je mets en évidence la cellule correspondant à l'adresse contenue dans PC.
        cell.classList.toggle("active", i === cpu.registers.pc);
    });
}