import { cpu } from "./engine.js";

// TEST DU VN-8

cpu.reset();

// Chargement du programme
cpu.memory[0] = 0x01; // LOAD
cpu.memory[1] = 0x0A; // Adresse 10
cpu.memory[2] = 0x02; // ADD
cpu.memory[3] = 0x0B; // Adresse 11
cpu.memory[4] = 0x03; // STORE
cpu.memory[5] = 0x0C; // Adresse 12
cpu.memory[6] = 0xFF; // HALT

// Chargement des données
cpu.memory[10] = 56;
cpu.memory[11] = 20;

// Démarrage
cpu.state.isRunning = true;

// Exécution
while (cpu.state.isRunning) {
    if (!cpu.step()) {
        break;
    }
}

// Résultats
console.log("PC :", cpu.registers.pc);
console.log("IR :", cpu.registers.ir);
console.log("ACC :", cpu.registers.acc);
console.log("Résultat memory[12] :", cpu.memory[12]);
console.log("État :", cpu.state.isRunning);


console.log("\n--- TEST 1 : OVERFLOW ---");

cpu.reset();
cpu.clearMemory();

cpu.memory[0] = 0x01; // LOAD 10
cpu.memory[1] = 10;
cpu.memory[2] = 0x02; // ADD 11
cpu.memory[3] = 11;
cpu.memory[4] = 0xFF; // HALT

cpu.memory[10] = 200;
cpu.memory[11] = 100;

cpu.state.isRunning = true;

while (cpu.state.isRunning) {
    if (!cpu.step()) break;
}

console.log("ACC :", cpu.registers.acc);


console.log("\n--- TEST 2 : INVALID OPCODE ---");

cpu.reset();
cpu.clearMemory();

cpu.memory[0] = 0x42;

cpu.state.isRunning = true;

let result = cpu.step();

console.log("Résultat step :", result);
console.log("PC :", cpu.registers.pc);
console.log("isRunning :", cpu.state.isRunning);


console.log("\n--- TEST 3 : INVALID ADDRESS ---");

cpu.reset();
cpu.clearMemory();

cpu.memory[0] = 0x01; // LOAD
cpu.memory[1] = 300;  // Adresse invalide

cpu.state.isRunning = true;

let Result = cpu.step();

console.log("Résultat step :", result);
console.log("PC :", cpu.registers.pc);
console.log("ACC :", cpu.registers.acc);
console.log("isRunning :", cpu.state.isRunning);