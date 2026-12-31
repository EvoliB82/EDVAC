export let cpu = {
    registers : {
    pc: 0,
    ir: null,
    acc: 0
    },

    memory : Array(256).fill(0),

    state : {
        isRunning : false,
        decodedInstruction : null
    },

    fetch() {
        this.registers.ir = this.memory[this.registers.pc];
        this.registers.pc = (this.registers.pc + 1) % this.memory.length;
        return true;
    },

    getOperand() {
        let success = this.fetch();
        if (!success) {
            return false;
        }
        let operande = this.registers.ir;
        if (!(Number.isInteger(operande) && operande >= 0 && operande <= 255)) {
            console.warn("L'opérade n'est pas valide");
            this.state.isRunning = false;
            return false; 
        }
        return operande;
    },

    decode() {
        if (!([0x01, 0x02, 0x03, 0x04, 0xFF].includes(this.registers.ir))) {
            console.warn("L'instruction n'est pas valide");
            this.state.isRunning = false;
            return false;
        }
        switch(this.registers.ir) {
            case 0x01: {
                let operation = "LOAD";
                let operande = this.getOperand();
                if (operande === false) {
                    return false;
                }
                return {
                    operation,
                    operande
                }
            }

            case 0x02: {
                let operation = "ADD";
                let operande = this.getOperand();
                if (operande === false) {
                    return false;
                }
                return {
                    operation,
                    operande
                }
            }

            case 0x03: {
                let operation = "STORE";
                let operande = this.getOperand();
                if (operande === false) {
                    return false;
                }
                return {
                    operation,
                    operande
                }
            }

            case 0x04: {
                let operation = "LOADI";
                let operande = this.getOperand();
                if (operande === false) {
                    return false;
                }
                return {
                    operation,
                    operande
                }
            }

            case 0xFF: {
                this.state.isRunning = false;
                return {
                    operation : "HALT"
                }
            }
        }
    },

    execute() {
        this.state.decodedInstruction = this.decode();
        if (this.state.decodedInstruction === false) {
            return false;
        }
        let operation = this.state.decodedInstruction.operation;

        switch(operation) {
            case "LOAD": {
                let operande = this.state.decodedInstruction.operande;
                if (
                !(Number.isFinite(operande) 
                && 
                Number.isInteger(operande))
                ||
                !(operande >= 0 
                && 
                operande < this.memory.length)
                ) {
                    console.warn("L'adresse en mémoire n'est pas un nombre entier valide.");
                    this.state.isRunning = false;
                    return false;
                }
                this.registers.acc = this.memory[operande];
                return true;
            }

            case "ADD": {
                let operande = this.state.decodedInstruction.operande;
                if (
                !(Number.isFinite(operande) 
                && 
                Number.isInteger(operande))
                ||
                !(operande >= 0 
                && 
                operande < this.memory.length)
                ) {
                    console.warn("L'adresse en mémoire n'est pas un nombre entier valide.");
                    this.state.isRunning = false;
                    return false;
                }
                this.registers.acc = (this.registers.acc + this.memory[operande]) % 256;
                return true;
            }

            case "STORE": {
                let operande = this.state.decodedInstruction.operande;
                if (
                !(Number.isFinite(operande) 
                && 
                Number.isInteger(operande))
                ||
                !(operande >= 0 
                && 
                operande < this.memory.length)
                ) {
                    console.warn("L'adresse n'est pas un nombre entier valide.");
                    this.state.isRunning = false;
                    return false;
                }
                this.memory[operande] = this.registers.acc;
                return true;
            }

            case "LOADI": {
                let operande = this.state.decodedInstruction.operande;
                if (
                !(Number.isFinite(operande) 
                && 
                Number.isInteger(operande))
                ||
                !(operande >= 0 
                && 
                operande < this.memory.length)
                ) {
                    console.warn("L'adresse n'est pas un nombre entier valide.");
                    this.state.isRunning = false;
                    return false;
                }
                this.registers.acc = operande;
                return true;
            }

            case "HALT": { 
                this.state.isRunning = false;
                return true;
            }
        }
        

    },

    step() {
         let fetchState = this.fetch();
         if (!(fetchState)) {
            return false;
        }
        let executeState = this.execute();
        if (!(executeState)) {
            return false;
        }
        return true;
    },

    reset() {
        this.registers.pc = 0;
        this.registers.acc = 0;
        this.state.isRunning = false;
        this.registers.ir = null;
        this.state.decodedInstruction = null;
    },

    clearMemory() {
        this.memory.fill(0);
    },
};

