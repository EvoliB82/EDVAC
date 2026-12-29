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
    const clearMemoryButton = DocumentTimeline.querySelctor("#clear-memory");

    runButton.addEventListener("click", run);

    pauseButton.addEventListener("click", pause);

    stopButton.addEventListener("click", stop);

    stepButton.addEventListener("click", step);

    clearMemoryButton.addEventListener("click", clearMemory);
}

function run() {
    if (cpu.state.isRunning) {
        return false;
    }

    cpu.state.isRunning = true;
    executionInterval =    setInterval(() => {
        const runSuccess = cpu.step();
        if (!runSuccess || !cpu.state.isRunning) {
            clearInterval(executionInterval);
            executionInterval = null;   
        }
    }, 1000/cpuFrequency);
}

function pause() {
    if (!cpu.state.isRunning) {
        return false;
    }
    clearInterval(executionInterval);
    executionInterval = null; 
    cpu.state.isRunning = false;
}

function stop() {
    if (executionInterval) {
        clearInterval(executionInterval);
    }
   
    executionInterval = null;
    cpu.reset();
}

function step() {
    if (executionInterval !== null) {
        pause();
    }

    cpu.step();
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

    pcValue.textContent = `pc : ${cpu.registers.pc}`;
    irValue.textContent = `ir : ${cpu.registers.ir}`;
    accValue.textContent = `acc : ${cpu.registers.acc}`;
    cpuStatus.textContent = `CPU state : ${cpu.state.isRunning}`;

}