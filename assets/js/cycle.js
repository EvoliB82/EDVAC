let currentStep = "fetch";
let pc = 0;
let ir = null;
let acc = 0;
let isRunning = false;
let decodedInstruction = null;
let timer = null;
let memory = Array(16).fill(0);
memory[0] = "LOAD 10";
memory[1] = "ADD 11";
memory[2] = "STORE 12";
memory[3] = "HALT";
memory[10] = 5;
memory[11] = 3;
let initialMemory = [...memory];

function nextStep() {
    if (!isRunning) {
        return;
    }
    if (currentStep === "fetch") {
        fetchCommand();
        if (isRunning) {
            currentStep = "decode";
        }
        
        updateDisplay();
        
        
        if (!isRunning) {
            return;
        }
        
    }
    
    else if (currentStep === "decode") {
        decodedInstruction = decodeCommand(ir);
        
        if (isRunning) {
           currentStep = "execute"; 
        }
        
        updateDisplay();
        
        
        if (!isRunning) {
            return;
        }
        
    }
    else if (currentStep === "execute") {
        executeCommand(decodedInstruction);
        
        if (isRunning) {
            currentStep = "fetch";
        }
        
        updateDisplay();
        
        if (!isRunning){
            return;
        }
        
    }
}

function fetchCommand() {
    if ((pc >= 0) && (pc < memory.length)) {
        ir = memory[pc];
        pc ++;
    }
    else {
        isRunning = false;
        pauseAuto();
        currentStep = "halted";
        return;
    }
}

function decodeCommand(str) {
    if (!(typeof str === "string")) {
        pauseAuto();
        console.warn("L'instruction doit être une chaîne de caractères.");
        isRunning = false;
        return;
    }
    const tableau = str.trim().split(/\s+/);
    if ((tableau.length === 2 && ["LOAD", "ADD", "STORE"].includes(tableau[0]) && 
        (Number.isFinite(Number(tableau[1])) && Number.isInteger(Number(tableau[1])))) 
        || 
        (tableau.length === 1 && tableau[0] === "HALT")) {
        return tableau;
    }
    else {
        console.warn("Instruction décodée ivalide. Elle doit contenir deux termes l'operation et l'operande");
        isRunning = false;
        pauseAuto();
        return;
    }
}

function executeCommand(instruction) {
    if (!(Array.isArray(instruction)) || instruction.length < 1) {
        pauseAuto();
        isRunning = false;
        return;
    }
    
    const operation = instruction[0];
    const operande = Number(instruction[1]);
         
    if (operation === "HALT"){ 
            isRunning = false;
            currentStep = "halted";
            pauseAuto();
            return;
    }
    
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

    
    switch (operation) {
    case "LOAD":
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
        acc = memory[operande];
        break;

    case "ADD":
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
        acc = acc + memory[operande];
        break;

    case "STORE":    
        memory[operande] = acc;
        break;

    default:
        console.warn("Operation inconnue : ", operation);
        isRunning = false;
        pauseAuto();
    }
}

function startCycle() {
    if (isRunning) {
        return;
    }
    isRunning = true;
}

function startAuto() {
    if (!timer && isRunning) {
        timer = setInterval(nextStep, 1000);
    }
}



function pauseAuto() {
    clearInterval(timer);
    timer = null;
}

function resetCycle() {
    if (timer) {
        clearInterval(timer);
    }
    timer = null;
    currentStep = "fetch";
    isRunning = false;
    pc = 0;
    ir = null;
    acc = 0;
    decodedInstruction = null;
    memory.splice(0, initialMemory.length, ...initialMemory);   
    updateDisplay();
}

function updateDisplay() {
    const currentStepDisplay = document.getElementById("current-step");
    const pcDisplay = document.getElementById("pc-display");
    const irDisplay = document.getElementById("ir-display");
    const accDisplay = document.getElementById("acc-display");

    if (currentStepDisplay) {
        currentStepDisplay.textContent = currentStep;
    }

    if (pcDisplay) {
        pcDisplay.textContent = pc;
    }

    if (irDisplay) {
        irDisplay.textContent = ir ?? "—";
    }

    if (accDisplay) {
        accDisplay.textContent = acc;
    }

    const phases = {
        fetch: document.getElementById("fetch-step"),
        decode: document.getElementById("decode-step"),
        execute: document.getElementById("execute-step")
    };

    Object.entries(phases).forEach(([phase, element]) => {
        if (element) {
            element.classList.toggle(
                "current-phase",
                currentStep === phase
            );
        }
    });

    renderMemory();
}




function renderMemory() {
    const container = document.getElementById("memory-display");

    if (!container) {
        console.warn("Zone d'affichage de la mémoire introuvable.");
        return;
    }

    const table = document.createElement("table");
    table.classList.add("memory-table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const addressHeader = document.createElement("th");
    addressHeader.textContent = "Adresse";

    const valueHeader = document.createElement("th");
    valueHeader.textContent = "Contenu";

    headerRow.append(addressHeader, valueHeader);
    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");

    memory.forEach((value, index) => {
        const row = document.createElement("tr");

        const addressCell = document.createElement("td");
        addressCell.textContent = index;

        const valueCell = document.createElement("td");
        const input = document.createElement("input");

        input.type = "text";
        input.classList.add("memory-cell-input");
        input.value = value ?? "";
        input.disabled = isRunning;
        input.setAttribute("aria-label", `Contenu de la case mémoire ${index}`);

        input.addEventListener("change", () => {
            if (isRunning) {
                return;
            }

            const newValue = input.value.trim();

            if (newValue === "") {
                memory[index] = "";
            } else if (Number.isInteger(Number(newValue))) {
                memory[index] = Number(newValue);
            } else {
                memory[index] = newValue;
            }

            renderMemory();
        });

        valueCell.appendChild(input);
        row.append(addressCell, valueCell);
        tbody.appendChild(row);
    });

    table.append(thead, tbody);

    container.replaceChildren(table);
}

document.addEventListener("DOMContentLoaded", () => {
    const startButton = document.getElementById("start-button");
    const nextButton = document.getElementById("next-button");
    const autoButton = document.getElementById("auto-button");
    const pauseButton = document.getElementById("pause-button");
    const resetButton = document.getElementById("reset-button");

    if (startButton) {
        startButton.addEventListener("click", () => {
            if (currentStep === "halted") {
                return;
            }

            startCycle();
            updateDisplay();
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            if (timer || currentStep === "halted") {
                return;
            }

            if (!isRunning) {
                startCycle();
            }

            nextStep();
        });
    }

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

    if (pauseButton) {
        pauseButton.addEventListener("click", () => {
            pauseAuto();
        });
    }

    if (resetButton) {
        resetButton.addEventListener("click", () => {
            resetCycle();
        });
    }

    updateDisplay();
    renderMemory();
});
