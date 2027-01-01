export let cpu = {
    // Je regroupe les registres du processeur
    registers: {
        pc: 0,
        ir: null,
        acc: 0
    },

    // Je crée une mémoire de 256 octets initialisés à 0
    memory: Array(256).fill(0),

    // Je stocke l'état actuel du processeur
    state: {
        isRunning: false,
        decodedInstruction: null
    },

    /**
     * Je récupère l'instruction située à l'adresse indiquée par le PC.
     * J'incrémente ensuite le PC pour préparer la prochaine lecture.
     */
    fetch() {
        this.registers.ir = this.memory[this.registers.pc];
        this.registers.pc = (this.registers.pc + 1) % this.memory.length;

        return true;
    },

    /**
     * Je récupère l'opérande située juste après l'instruction.
     * Je vérifie ensuite qu'elle correspond à un octet valide.
     */
    getOperand() {
        let success = this.fetch();

        if (!success) {
            return false;
        }

        let operande = this.registers.ir;

        // Je vérifie que l'opérande est un entier compris entre 0 et 255
        if (!(Number.isInteger(operande) && operande >= 0 && operande <= 255)) {
            console.warn("L'opérade n'est pas valide");
            this.state.isRunning = false;
            return false;
        }

        return operande;
    },

    /**
     * Je décode l'instruction récupérée dans le registre IR.
     * Je détermine l'opération à effectuer et récupère son opérande si nécessaire.
     */
    decode() {
        // Je vérifie que l'opcode correspond à une instruction connue
        if (!([0x01, 0x02, 0x03, 0x04, 0xFF].includes(this.registers.ir))) {
            console.warn("L'instruction n'est pas valide");
            this.state.isRunning = false;
            return false;
        }

        switch (this.registers.ir) {
            case 0x01: {
                let operation = "LOAD";
                let operande = this.getOperand();

                if (operande === false) {
                    return false;
                }

                return {
                    operation,
                    operande
                };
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
                };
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
                };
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
                };
            }

            case 0xFF: {
                // J'arrête le processeur lorsque je rencontre HALT
                this.state.isRunning = false;

                return {
                    operation: "HALT"
                };
            }
        }
    },

    /**
     * J'exécute l'instruction qui vient d'être décodée.
     * Je modifie les registres ou la mémoire selon l'opération.
     */
    execute() {
        this.state.decodedInstruction = this.decode();

        if (this.state.decodedInstruction === false) {
            return false;
        }

        let operation = this.state.decodedInstruction.operation;

        switch (operation) {
            case "LOAD": {
                let operande = this.state.decodedInstruction.operande;

                // Je vérifie que l'adresse en mémoire est un entier valide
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

                // Je charge dans ACC la valeur située à l'adresse mémoire
                this.registers.acc = this.memory[operande];

                return true;
            }

            case "ADD": {
                let operande = this.state.decodedInstruction.operande;

                // Je vérifie que l'adresse en mémoire est un entier valide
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

                // J'ajoute la valeur en mémoire à ACC en restant sur 8 bits
                this.registers.acc = (this.registers.acc + this.memory[operande]) % 256;

                return true;
            }

            case "STORE": {
                let operande = this.state.decodedInstruction.operande;

                // Je vérifie que l'adresse en mémoire est un entier valide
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

                // Je stocke la valeur de ACC à l'adresse mémoire indiquée
                this.memory[operande] = this.registers.acc;

                return true;
            }

            case "LOADI": {
                let operande = this.state.decodedInstruction.operande;

                // Je vérifie que la valeur immédiate est un entier valide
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

                // Je charge directement la valeur de l'opérande dans ACC
                this.registers.acc = operande;

                return true;
            }

            case "HALT": {
                // J'arrête l'exécution du programme
                this.state.isRunning = false;

                return true;
            }
        }
    },

    /**
     * Je réalise un cycle complet du processeur.
     * Je récupère l'instruction puis je l'exécute.
     */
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

    /**
     * Je réinitialise les registres et l'état du processeur.
     * Je conserve le contenu de la mémoire.
     */
    reset() {
        this.registers.pc = 0;
        this.registers.acc = 0;
        this.state.isRunning = false;
        this.registers.ir = null;
        this.state.decodedInstruction = null;
    },

    /**
     * Je vide entièrement la mémoire en remplaçant toutes ses valeurs par 0.
     */
    clearMemory() {
        this.memory.fill(0);
    }
};