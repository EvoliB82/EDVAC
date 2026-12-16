let currentStep = "fetch";
let pc = 0;
let ir = null;
let acc = 0;
let isRunning = false;
let decodedInstruction = null;

function nextStep() {
    if (!isRunning) {
        return;
    }
    if (currentStep === "fetch") {
        fetchCommand();
        if (!isRunning) {
            return;
        }
        currentStep = "decode";
    }
    else if (currentStep === "decode") {
        decodedInstruction = decodeCommand(ir);
        if (!isRunning) {
            return;
        }
        currentStep = "execute";
    }
    else if (currentStep === "execute") {
        executeCommand(decodedInstruction);
        if (!isRunning){
            return;
        }
        currentStep = "fetch";
    }
}

function fetchCommand() {
    if ((pc >= 0) && (pc < memory.length)) {
        ir = memory[pc];
        pc ++;
    }
    else {
        isRunning = false;
        return;
    }
}

function decodeCommand(str) {
    const tableau = str.trim().split(/\s+/);
    if ((tableau.length === 2 && ["LOAD", "ADD", "STORE"].includes(tableau[0]) && 
        (Number.isFinite(Number(tableau[1])) && Number.isInteger(Number(tableau[1])))) 
        || 
        (tableau.length === 1 && tableau[0] === "HALT")) {
        return tableau;
    }
    else {
        console.warn("Instruction décodée ivalide. Elle doit contenir deux termes l'operation et l'operande");
        isRuning = false;
        return;
    }
}

function executeCommand(instruction) {
    const operation = instruction[0];
    const operande = instruction[1];
         
    if (operation === "HALT"){ 
            isRunning = false;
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
        return;
    }

    
    switch (operation) {
    case "LOAD":
        acc = memory[operande];
        break;

    case "ADD":
        acc = acc + memory[operande];
        break;

    case "STORE":
        memory[operande] = acc
        break;

    default:
        console.warn("Operation inconnue : ", operation);
    }
}