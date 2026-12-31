import { cpu } from "./engine.js";

document.addEventListener("DOMContentLoaded", () => {
    initSimulator();
});

let cpuFrequency = 1;
let executionInterval = null;
let loadingFrequency = 1;
const programStatus = document.querySelector("#program-status");
const programFileInput = document.querySelector("#program-file");


function initSimulator() {
    const runButton = document.querySelector("#run");
    const pauseButton = document.querySelector("#pause");
    const stopButton = document.querySelector("#stop");
    const stepButton = document.querySelector("#step");
    const clearMemoryButton = document.querySelector("#clear-memory");
    const loadProgramButton = document.querySelector("#load-program");
    const cpuFrequencyInput = document.querySelector("#cpu-frequency");
    const loadingFrequencyInput = document.querySelector("#loading-frequency");

    runButton.addEventListener("click", run);
    pauseButton.addEventListener("click", pause);
    stopButton.addEventListener("click", stop);
    stepButton.addEventListener("click", step);
    clearMemoryButton.addEventListener("click", clearMemory);
    loadProgramButton.addEventListener("click", loadProgram);
    programFileInput.addEventListener("change", loadTextFile);
    cpuFrequencyInput.addEventListener("change", () => {
        cpuFrequency = Number(cpuFrequencyInput.value);
    });
    loadingFrequencyInput.addEventListener("change", () => {
        loadingFrequency = Number(loadingFrequencyInput.value);
    });

    updateUI();
    initMemoryDisplay();
}

function run() {
    if (cpu.state.isRunning) {
        return false;
    }

    cpu.state.isRunning = true;
    updateUI();
    updateMemoryUI();

    executionInterval = setInterval(() => {
        const runSuccess = cpu.step();

        if (!runSuccess || !cpu.state.isRunning) {
            clearInterval(executionInterval);
            executionInterval = null;
            cpu.state.isRunning = false;
        }

        updateUI();
        updateMemoryUI();
    }, 1000 / cpuFrequency);
}

function pause() {
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    cpu.state.isRunning = false;
    updateUI();
    updateMemoryUI();
}

function stop() {
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    cpu.reset();
    updateUI();
    updateMemoryUI();
}

function step() {
    if (executionInterval !== null) {
        pause();
    }

    cpu.step();
    updateUI();
    updateMemoryUI();
}

function clearMemory() {
    stop();
    cpu.clearMemory();
    updateUI();
    updateMemoryUI();
}

function updateUI() {
    const pcValue = document.querySelector("#pc-value");
    const irValue = document.querySelector("#ir-value");
    const accValue = document.querySelector("#acc-value");
    const cpuStatus = document.querySelector("#cpu-status");

    let irValueDisplayed = "--";
    let stateValueDisplayed = "Stopped";

    if (cpu.registers.ir !== null) {
        irValueDisplayed = cpu.registers.ir;
    }

    if (cpu.state.isRunning) {
        stateValueDisplayed = "Running";
    }

    pcValue.textContent = `PC : ${cpu.registers.pc}`;
    irValue.textContent = `IR : ${irValueDisplayed}`;
    accValue.textContent = `ACC : ${cpu.registers.acc}`;
    cpuStatus.textContent = `CPU state : ${stateValueDisplayed}`;
}

function loadProgram() {
    const programInput = document.querySelector("#program-input");
    const program = programInput.value;

    let machineCode = [];
    let line = 1;

    const opcodes = {
        LOAD: 1,
        ADD: 2,
        STORE: 3,
        LOADI: 4,
        HALT: 255
    };

    let program1 = program.trim();
    let program2 = program1.split("\n");

    let program3 = program2.filter(element => {
        return element.trim() !== "";
    });

    for (const instruction of program3) {
        let parts = instruction.trim().split(/\s+/);
        let operation = parts[0];

        if (operation === "HALT") {
            if (parts.length !== 1) {
                programStatus.textContent = `ERROR line ${line}: HALT n'attend pas d'opérande`;
                return false;
            }

            machineCode.push(255);
            line++;
            continue;
        }

        let operande = parts[1];

        if (opcodes[operation] === undefined) {
            programStatus.textContent = `ERROR line ${line}: instruction inconnue`;
            return false;
        }

        if (
            !Number.isInteger(Number(operande)) ||
            Number(operande) < 0 ||
            Number(operande) > 255 ||
            parts.length !== 2
        ) {
            programStatus.textContent = `ERROR line ${line}: opérande invalide`;
            return false;
        }

        machineCode.push(opcodes[operation]);
        machineCode.push(Number(operande));

        line++;
    }

    if (machineCode.length > cpu.memory.length) {
        programStatus.textContent = "Programme trop volumineux pour la RAM (256 octets maximum).";
        return false;
    }

    // Arrêt de l'exécution précédente
    if (executionInterval !== null) {
        clearInterval(executionInterval);
        executionInterval = null;
    }

    // Réinitialisation du processeur et de la mémoire
    cpu.reset();
    cpu.clearMemory();

    // Chargement du programme en mémoire
    let i = 0;

    const loadingInterval = setInterval(() => {
        cpu.memory[i] = machineCode[i];
        updateMemoryUI();

        i++;

        if (i >= machineCode.length) {
            clearInterval(loadingInterval);
            programStatus.textContent = "Programme chargé en mémoire.";
            updateUI();
        }
    }, 1000 / loadingFrequency);

    programStatus.textContent = "Code compilé sans erreur.";

    updateUI();
    updateMemoryUI();

    document.querySelector("#memory").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    return true;
}

function loadTextFile(event) {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (!file.name.toLowerCase().endsWith(".txt")) {
        programStatus.textContent = "Veuillez sélectionner un fichier .txt";
        return;
    }
    
    const reader = new FileReader();

    reader.onload = () => {
        document.querySelector("#program-input").value = reader.result;
        programStatus.textContent = `Fichier ${file.name} importé.`;
        event.target.value = "";
    };

    reader.onerror = () => {
        programStatus.textContent = "Erreur lors de la lecture du fichier.";
    };

    reader.readAsText(file);
}

function initMemoryDisplay() {
    const memoryDisplay = document.querySelector("#memory-display");

    for (let i = 0; i < cpu.memory.length; i++) {
        const cell = document.createElement("div");
        cell.classList.add("memory-cell");

        const address = document.createElement("span");
        address.classList.add("memory-address");
        address.textContent = i.toString(16).toUpperCase().padStart(2, "0");

        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = "255";
        input.value = cpu.memory[i];
        input.dataset.address = i;
        input.setAttribute("aria-label", `Valeur à l'adresse ${i}`);

        input.addEventListener("change", () => {
            const value = Number(input.value);

            if (Number.isInteger(value) && value >= 0 && value <= 255) {
                cpu.memory[i] = value;
            } else {
                input.value = cpu.memory[i];
            }
        });

        cell.append(address, input);
        memoryDisplay.appendChild(cell);
    }
}

function updateMemoryUI() {
    const cells = document.querySelectorAll(".memory-cell");

    cells.forEach((cell, i) => {
        const input = cell.querySelector("input");

        if (document.activeElement !== input) {
            input.value = cpu.memory[i];
        }

        cell.classList.toggle("active", i === cpu.registers.pc);
    });
}