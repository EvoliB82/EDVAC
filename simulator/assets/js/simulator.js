import { cpu } from "./engine.js";

document.addEventListener("DOMContentLoaded", () => {
    initSimulator();
});

let cpuFrequency = 10;
let executionInterval = null;


function initSimulator() {
    const runButton = document.querySelector("#run");
    const pauseButton = document.querySelector("#pause");
    const stopButton = document.querySelector("#stop");
    const stepButton = document.querySelector("#step");
    const clearMemoryButton = document.querySelector("#clear-memory");

    runButton.addEventListener("click", run);

    pauseButton.addEventListener("click", pause);

    stopButton.addEventListener("click", stop);

    stepButton.addEventListener("click", step);

    clearMemoryButton.addEventListener("click", clearMemory);

    updateUI();
}

function run() {
    if (cpu.state.isRunning) {
        return false;
    }
    cpu.state.isRunning = true;
    updateUI();
    executionInterval =    setInterval(() => {
        const runSuccess = cpu.step();
        if (!runSuccess || !cpu.state.isRunning) {
            clearInterval(executionInterval);
            executionInterval = null;   
        }
        updateUI();
    }, 1000/cpuFrequency);
}

function pause() {
    if (!cpu.state.isRunning) {
        return false;
    }
    clearInterval(executionInterval);
    executionInterval = null; 
    cpu.state.isRunning = false;
    updateUI();
}

function stop() {
    if (executionInterval) {
        clearInterval(executionInterval);
    }
   
    executionInterval = null;
    cpu.reset();
    updateUI();
}

function step() {
    if (executionInterval !== null) {
        pause();
    }

    cpu.step();
    updateUI();
}

function clearMemory() {
    stop();
    cpu.clearMemory();
}

function updateUI() {
    const pcValue = document.querySelector("#pc-value");
    const irValue = document.querySelector("#ir-value");
    const accValue = document.querySelector("#acc-value");
    const cpuStatus = document.querySelector("#cpu-status");
    let irValueDisplayed = "--";
    let stateValueDisplayed = "Stopped";

    if (!(cpu.registers.ir === null)) {
        irValueDisplayed = cpu.registers.ir;
    }


    if (cpu.state.isRunning) {
        stateValueDisplayed = "Running";
    }


    pcValue.textContent = `pc : ${cpu.registers.pc}`;
    irValue.textContent = `ir : ${irValueDisplayed}`;
    accValue.textContent = `acc : ${cpu.registers.acc}`;
    cpuStatus.textContent = `CPU state : ${stateValueDisplayed}`;

}

function loadProgram() {
    const programInput = document.querySelector("#program-input");
    const program = programInput.value;
}