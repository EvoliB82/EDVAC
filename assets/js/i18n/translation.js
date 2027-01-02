window.translations = {
    /* =========================================================
       FRANÇAIS
       ========================================================= */
    fr: {
        navigation: {
            title: "EDVAC - Architecture de Von Neumann",
            home: "Accueil",
            components: "Composants",
            cycle: "Cycle d'instruction",
            quiz: "Quiz",
            simulator: "Simulateur"
        },

        common: {
            themeToggleAria: "Changer de thème",
            languageAria: "Langue",
            pageNotFound: "Page non détectée"
        },

        index: {
            hero: {
                discoverComputing: "Découvrir l'informatique",
                understand: "Comprendre l'architecture de Von Neumann",
                how: "Comment un ordinateur arrive-t-il à exécuter un programme ? Découvre les grands principes de son fonctionnement : le processeur, la mémoire, les échanges d'informations et le cycle d'instruction.",
                discoverComponents: "Découvrir les composants",
                explore: "Explorer le site"
            },
            explorer: {
                functioning: "Le fonctionnement en bref",
                essential: "Les éléments essentiels",
                architecture: "Dans cette architecture, les instructions et les données sont stockées dans la mémoire. Le processeur vient chercher les instructions, les interprète puis les exécute.",
                processor: "01 · Le processeur",
                interprets: "Il interprète et exécute les instructions.",
                memory: "02 · La mémoire",
                keeps: "Elle conserve les programmes et les données.",
                entries: "03 · Les entrées / sorties",
                allow: "Elles permettent de communiquer avec l'extérieur."
            },
            discovery: {
                kicker: "Parcours de découverte",
                explore: "Explore les différentes parties",
                section: "Chaque rubrique présente une partie du fonctionnement de l'ordinateur. Clique sur une carte pour accéder à la page correspondante.",
                components: "Les composants",
                discover: "Découvrir le rôle des éléments de l'ordinateur.",
                cycle: "Le cycle d'instruction",
                understand: "Comprendre les étapes d'exécution d'une instruction.",
                material: "Le matériel",
                observe: "Observer l'organisation physique de l'ordinateur.",
                quiz: "Le quiz",
                test: "Tester ses connaissances de manière interactive."
            },
            info: {
                remember: "À retenir",
                architecture: "Une architecture fondée sur la coopération",
                processor: "Le processeur, la mémoire et les périphériques ont des rôles différents, mais ils travaillent ensemble. Les bus assurent la circulation des données, des adresses et des signaux de commande entre les composants."
            }
        },

        composants: {
            intro: {
                title: "Les composants de l'ordinateur",
                p1: "Un ordinateur est constitué de plusieurs composants qui travaillent ensemble pour exécuter des programmes et traiter des informations.",
                p2: "Dans l'architecture de Von Neumann, le processeur, la mémoire et les dispositifs d'entrée-sortie communiquent grâce à différents bus.",
                p3: "Cliquez sur un composant pour découvrir son fonctionnement."
            },
            sections: {
                cpu: {
                    title: "1. Le processeur et ses composants",
                    p: "Le processeur (CPU) exécute les instructions des programmes. Il contient plusieurs éléments qui assurent le traitement des informations."
                },
                memory: {
                    title: "2. La mémoire et les bus",
                    p: "La mémoire conserve les instructions et les données. Les bus permettent aux différents composants de communiquer entre eux."
                },
                hardware: {
                    title: "3. Les composants matériels",
                    p: "L'ordinateur possède également des composants physiques qui assurent son fonctionnement."
                },
                io: {
                    title: "4. Les périphériques d'entrée et de sortie",
                    p: "Les périphériques permettent à l'utilisateur de communiquer avec l'ordinateur."
                }
            },
            infoPanel: {
                title: "Informations sur le composant",
                subtitle: "Découvrez les composants",
                defaultDesc: "Sélectionnez un composant ci-dessus pour découvrir son fonctionnement."
            }
        },

        cycle: {
            hero: {
                kicker: "COMPRENDRE LE PROCESSEUR",
                title: "Le cycle d'instruction",
                p: "Comment un ordinateur exécute-t-il les instructions d'un programme ? Pour fonctionner, le processeur répète continuellement un cycle composé de trois étapes : le chargement, le décodage et l'exécution.",
                link: "Découvrir le cycle interactif"
            },
            steps: {
                kicker: "FONCTIONNEMENT",
                title: "Les trois étapes du cycle",
                p: "Chaque instruction passe successivement par ces trois phases.",
                fetch: {
                    title: "Chargement",
                    sub: "Fetch",
                    p1: "Le processeur récupère une instruction dans la mémoire vive. Le compteur ordinal (PC) indique l'adresse à laquelle se trouve cette instruction.",
                    p2: "L'instruction est placée dans le registre d'instruction (IR), puis le compteur ordinal est incrémenté pour préparer la récupération suivante."
                },
                decode: {
                    title: "Décodage",
                    sub: "Decode",
                    p1: "L'unité de commande analyse l'instruction récupérée afin d'identifier l'opération à effectuer.",
                    p2: "Elle détermine les données nécessaires et les composants qui devront intervenir, comme l'UAL ou les registres."
                },
                execute: {
                    title: "Exécution",
                    sub: "Execute",
                    p1: "Le processeur réalise l'opération demandée. Si l'instruction nécessite un calcul, l'UAL effectue l'opération arithmétique ou logique.",
                    p2: "Le résultat est ensuite enregistré dans un registre ou dans la mémoire."
                }
            },
            summary: {
                kicker: "VUE D'ENSEMBLE",
                title: "Le cycle en résumé",
                fetch: "Récupération",
                decode: "Analyse",
                execute: "Exécution",
                caption: "Une fois l'exécution terminée, le processeur recommence le cycle avec l'instruction suivante, sauf si le programme s'arrête."
            },
            example: {
                kicker: "MISE EN PRATIQUE",
                title: "Exemple : effectuer une addition",
                p: "Prenons un programme qui doit additionner les nombres 5 et 3.",
                step1: {
                    title: "Chargement",
                    p: "Le processeur récupère l'instruction <code>ADD 11</code> dans la mémoire et la place dans le registre d'instruction."
                },
                step2: {
                    title: "Décodage",
                    p: "L'unité de commande comprend qu'il faut additionner le contenu de l'adresse mémoire 11 à l'accumulateur."
                },
                step3: {
                    title: "Exécution",
                    p: "L'UAL réalise l'addition : 5 + 3 = 8. Le résultat est placé dans l'accumulateur."
                }
            },
            simulator: {
                kicker: "EXPÉRIMENTATION",
                title: "Observer le cycle en action",
                p: "Lance le programme et observe le processeur effectuer chaque étape de son cycle d'instruction.",
                toolbarTitle: "Processeur pédagogique",
                toolbarP: "Programme d'addition : 5 + 3",
                tag: "EDVAC",
                stepLabel: "Étape actuelle",
                phaseFetch: "Fetch",
                phaseDecode: "Decode",
                phaseExecute: "Execute",
                pcLabel: "PC",
                pcDesc: "Compteur ordinal",
                irLabel: "IR",
                irDesc: "Registre d'instruction",
                accLabel: "ACC",
                accDesc: "Accumulateur",
                nextButton: "Étape suivante",
                autoButton: "Automatique",
                pauseButton: "Pause",
                resetButton: "Réinitialiser",
                memoryTitle: "Mémoire vive",
                memoryP: "Tu peux modifier les valeurs lorsque le cycle est arrêté.",
                memoryAddress: "Adresse",
                memoryValue: "Contenu",
                memoryCellAria: "Contenu de la case mémoire",
                halted: "halted",
                fetch: "fetch",
                decode: "decode",
                execute: "execute"
            },
            roles: {
                kicker: "ARCHITECTURE",
                title: "Le rôle des composants",
                memory: { title: "La mémoire", p: "Conserve les instructions et les données du programme." },
                pc: { title: "Le compteur ordinal (PC)", p: "Indique l'adresse de la prochaine instruction à récupérer." },
                ir: { title: "Le registre d'instruction (IR)", p: "Conserve l'instruction actuellement récupérée." },
                control: { title: "L'unité de commande", p: "Décode les instructions et organise leur exécution." },
                alu: { title: "L'UAL", p: "Effectue les opérations arithmétiques et logiques." },
                bus: { title: "Les bus", p: "Permettent la circulation des données et des signaux entre les composants." }
            },
            conclusion: {
                kicker: "À RETENIR",
                title: "Un fonctionnement cyclique",
                p: "Le cycle d'instruction permet au processeur de récupérer, comprendre et exécuter les instructions d'un programme. Ces trois étapes se répètent continuellement pour permettre à l'ordinateur de réaliser les tâches demandées."
            },
            footer: "EDVAC · Architecture de Von Neumann · Cycle d'instruction"
        },

        quiz: {
            questionLabel: "Question",
            nextButton: "Suivant",
            finishedTitle: "Quiz terminé !",
            scoreLabel: "Ton score :",
            resetButton: "Recommencer",
            questions: [
                {
                    question: "Quel est le principe fondamental de l'architecture de Von Neumann ?",
                    answers: [
                        "Les instructions et les données sont stockées dans la même mémoire.",
                        "Chaque composant possède sa propre mémoire indépendante.",
                        "Le processeur ne possède aucun registre.",
                        "Les données sont stockées uniquement dans le processeur."
                    ],
                    correctAnswer: 0,
                    explanation: "Dans l'architecture de Von Neumann, les instructions et les données partagent la même mémoire."
                },
                {
                    question: "Quel ordinateur est associé à la mise en pratique de cette architecture ?",
                    answers: ["ENIAC", "EDVAC", "Colossus", "Apple I"],
                    correctAnswer: 1,
                    explanation: "L'EDVAC est l'un des premiers ordinateurs conçus autour du principe du programme enregistré."
                },
                {
                    question: "Quel est le rôle de l'UAL (unité arithmétique et logique) ?",
                    answers: [
                        "Stocker les instructions.",
                        "Contrôler les périphériques.",
                        "Effectuer les opérations arithmétiques et logiques.",
                        "Gérer uniquement la mémoire."
                    ],
                    correctAnswer: 2,
                    explanation: "L'UAL réalise notamment les additions, soustractions et opérations logiques."
                },
                {
                    question: "Quel registre contient l'adresse de la prochaine instruction à lire ?",
                    answers: ["IR (Instruction Register)", "ACC (Accumulator)", "PC (Program Counter)", "UAL"],
                    correctAnswer: 2,
                    explanation: "Le PC contient l'adresse de la prochaine instruction à récupérer en mémoire."
                },
                {
                    question: "Quel est le rôle du registre IR ?",
                    answers: [
                        "Conserver l'instruction en cours de traitement.",
                        "Stocker le résultat de chaque addition.",
                        "Contenir l'adresse de la prochaine instruction.",
                        "Alimenter le processeur."
                    ],
                    correctAnswer: 0,
                    explanation: "L'IR conserve l'instruction récupérée en mémoire afin qu'elle puisse être décodée et exécutée."
                },
                {
                    question: "Quel composant coordonne le fonctionnement du processeur ?",
                    answers: ["La mémoire vive.", "L'unité de contrôle.", "Le disque dur.", "L'écran."],
                    correctAnswer: 1,
                    explanation: "L'unité de contrôle interprète les instructions et coordonne les opérations des différents composants."
                },
                {
                    question: "Quelle est la première étape du cycle d'instruction ?",
                    answers: ["Execute", "Decode", "Fetch", "Store"],
                    correctAnswer: 2,
                    explanation: "Fetch consiste à récupérer l'instruction en mémoire, généralement à l'adresse indiquée par le PC."
                },
                {
                    question: "Que se passe-t-il pendant l'étape Decode ?",
                    answers: [
                        "Le processeur récupère l'instruction.",
                        "Le processeur interprète l'instruction pour déterminer l'opération à réaliser.",
                        "Le processeur affiche le résultat à l'écran.",
                        "Le processeur efface la mémoire."
                    ],
                    correctAnswer: 1,
                    explanation: "Decode permet d'identifier l'opération demandée et ses éventuels opérandes."
                },
                {
                    question: "À quoi sert le bus d'adresses ?",
                    answers: [
                        "À transporter les résultats des calculs.",
                        "À transmettre les adresses des données ou instructions.",
                        "À alimenter les composants.",
                        "À décoder les instructions."
                    ],
                    correctAnswer: 1,
                    explanation: "Le bus d'adresses indique l'emplacement mémoire auquel le processeur souhaite accéder."
                },
                {
                    question: "Dans une architecture de Von Neumann, que partagent les instructions et les données ?",
                    answers: [
                        "Le même registre PC.",
                        "La même unité arithmétique.",
                        "La même mémoire.",
                        "Le même bus d'adresses uniquement."
                    ],
                    correctAnswer: 2,
                    explanation: "Les instructions et les données sont stockées dans une mémoire commune, ce qui caractérise cette architecture."
                },
                {
                    question: "Une fois qu'un ordinateur a terminé tous ses calculs, que mérite-t-il ?",
                    answers: [
                        "Une pause bien méritée.",
                        "Une petite récompense pour ses efforts.",
                        "Un dernier clic pour célébrer son travail."
                    ],
                    correct: 2,
                    surprise: true,
                    explanation: "L'ordinateur a bien travaillé, il mérite un dernier clic !"
                }
            ]
        },

        simulator: {
            heading: {
                eyebrow: "ENVIRONNEMENT DE SIMULATION",
                title: "Simulateur VN-8",
                p: "Un processeur pédagogique 8 bits basé sur l'architecture de Von Neumann."
            },
            cpuStatus: {
                label: "ÉTAT DU PROCESSEUR",
                stopped: "CPU state : Stopped",
                running: "CPU state : Running"
            },
            controls: {
                title: "Commandes",
                run: "▶ Run",
                pause: "Ⅱ Pause",
                step: "⇥ Step",
                stop: "■ Stop",
                clearMemory: "Effacer la mémoire"
            },
            frequencies: {
                loadingLabel: "Fréquence de chargement",
                cpuLabel: "Fréquence du processeur",
                bytesPerSec: "octet/s",
                bytesPerSecPlural: "octets/s",
                instrPerSec: "instruction/s",
                instrPerSecPlural: "instructions/s"
            },
            registers: {
                title: "Registres CPU",
                pcName: "PROGRAM COUNTER",
                pcDesc: "Prochaine adresse",
                irName: "INSTRUCTION REGISTER",
                irDesc: "Instruction courante",
                accName: "ACCUMULATOR",
                accDesc: "Résultat des opérations"
            },
            memory: {
                eyebrow: "MAIN MEMORY",
                title: "Mémoire vive — RAM",
                capacity: "256 BYTES",
                description: "Adresses de 0 à 255 · Chaque case contient un octet.",
                legendMemory: "Mémoire",
                legendActive: "Adresse active",
                cellAria: "Valeur à l'adresse"
            },
            program: {
                title: "Éditeur de programme",
                description: "Écrivez ou importez votre programme assembleur.",
                placeholder: "LOADI 5\nSTORE 10\nLOADI 7\nADD 10\nSTORE 11\nHALT",
                importLabel: "↑ Importer un fichier .txt",
                compileButton: "Compiler et charger →",
                statusWaiting: "En attente d'un programme.",
                statusCompiled: "Code compilé sans erreur.",
                statusLoaded: "Programme chargé en mémoire.",
                statusTooBig: "Programme trop volumineux pour la RAM (256 octets maximum).",
                statusFileImported: "Fichier importé.",
                statusFileError: "Erreur lors de la lecture du fichier.",
                statusWrongExtension: "Veuillez sélectionner un fichier .txt",
                errorHaltOperand: "HALT n'attend pas d'opérande",
                errorUnknownInstruction: "instruction inconnue",
                errorInvalidOperand: "opérande invalide",
                errorLine: "ERROR line"
            },
            footer: "VN-8 · 8-bit educational CPU · EDVAC project"
        },

        componentsData: {
            alu: {
                name: "Unité arithmétique et logique (UAL)",
                description: "Effectue les opérations arithmétiques (addition, soustraction...) et logiques (ET, OU, NON...).",
                role: "Elle réalise les calculs et les comparaisons nécessaires à l'exécution des instructions."
            },
            "control-unit": {
                name: "Unité de contrôle",
                description: "Elle dirige et coordonne le fonctionnement du processeur.",
                role: "Elle décode les instructions et envoie les signaux de commande aux autres composants."
            },
            acc: {
                name: "Accumulateur (ACC)",
                description: "Registre interne du processeur utilisé pour stocker temporairement les résultats des opérations.",
                role: "Il conserve notamment les résultats produits par l'UAL."
            },
            pc: {
                name: "Compteur ordinal (PC)",
                description: "Registre contenant l'adresse de la prochaine instruction à lire en mémoire.",
                role: "Il permet au processeur de suivre l'ordre d'exécution du programme."
            },
            ir: {
                name: "Registre d'instruction (IR)",
                description: "Registre qui contient l'instruction actuellement en cours de traitement.",
                role: "Il conserve l'instruction récupérée en mémoire pendant son décodage et son exécution."
            },
            memory: {
                name: "Mémoire centrale",
                description: "Elle contient les instructions des programmes ainsi que les données utilisées.",
                role: "Elle permet au processeur de lire et d'écrire des informations."
            },
            "data-bus": {
                name: "Bus de données",
                description: "Ensemble de lignes permettant de transporter les données entre les composants.",
                role: "Il transporte les valeurs échangées entre le processeur, la mémoire et les périphériques."
            },
            "address-bus": {
                name: "Bus d'adresses",
                description: "Ensemble de lignes permettant de transmettre les adresses des cases mémoire ou des périphériques.",
                role: "Il indique où les données doivent être lues ou écrites."
            },
            "control-bus": {
                name: "Bus de contrôle",
                description: "Ensemble de lignes transportant les signaux de commande et de synchronisation.",
                role: "Il permet notamment de signaler une lecture ou une écriture en mémoire."
            },
            "input-output": {
                name: "Entrées / sorties",
                description: "Ensemble des dispositifs permettant à l'ordinateur de communiquer avec l'extérieur.",
                role: "Les entrées transmettent des informations à l'ordinateur ; les sorties restituent les résultats."
            },
            motherboard: {
                name: "Carte mère",
                description: "Circuit imprimé principal de l'ordinateur sur lequel sont connectés les différents composants.",
                role: "Elle assure les connexions et les échanges de données entre les composants matériels."
            },
            cpu: {
                name: "Processeur (CPU)",
                description: "Composant qui exécute les instructions des programmes et effectue les traitements.",
                role: "Il interprète et exécute les instructions en coordonnant les opérations de l'ordinateur."
            },
            ram: {
                name: "Mémoire vive (RAM)",
                description: "Mémoire rapide et volatile qui conserve temporairement les programmes et données en cours d'utilisation.",
                role: "Elle fournit rapidement au processeur les données et instructions nécessaires aux traitements."
            },
            storage: {
                name: "Stockage (SSD / HDD)",
                description: "Dispositif permettant de conserver durablement les fichiers, les programmes et le système d'exploitation.",
                role: "Il sauvegarde les données même lorsque l'ordinateur est éteint."
            },
            gpu: {
                name: "Carte graphique (GPU)",
                description: "Composant spécialisé dans le traitement des données graphiques et des calculs parallèles.",
                role: "Elle produit les images destinées à être affichées à l'écran."
            },
            psu: {
                name: "Bloc d'alimentation",
                description: "Composant qui transforme le courant électrique du secteur en tensions adaptées aux composants de l'ordinateur.",
                role: "Il fournit l'énergie électrique nécessaire au fonctionnement de la machine."
            },
            cooling: {
                name: "Système de refroidissement",
                description: "Ensemble des dispositifs permettant d'évacuer la chaleur produite par les composants.",
                role: "Il maintient les composants à une température de fonctionnement adaptée."
            },
            "optical-drive": {
                name: "Lecteur optique",
                description: "Périphérique capable de lire et parfois de graver des disques optiques comme les CD, DVD et Blu-ray.",
                role: "Il permet d'accéder aux données enregistrées sur des supports optiques."
            },
            "expansion-card": {
                name: "Carte d'extension",
                description: "Carte électronique ajoutée à la carte mère pour apporter de nouvelles fonctionnalités à l'ordinateur.",
                role: "Elle permet notamment d'ajouter des capacités réseau, audio ou graphiques."
            },
            monitor: {
                name: "Écran",
                description: "Périphérique de sortie qui affiche les informations visuelles produites par l'ordinateur.",
                role: "Il permet à l'utilisateur de visualiser les résultats des traitements."
            },
            keyboard: {
                name: "Clavier",
                description: "Périphérique d'entrée composé de touches permettant de saisir du texte et des commandes.",
                role: "Il transmet les saisies de l'utilisateur à l'ordinateur."
            },
            mouse: {
                name: "Souris",
                description: "Périphérique de pointage permettant de déplacer un curseur et d'effectuer des actions à l'écran.",
                role: "Elle transmet les mouvements et les clics de l'utilisateur à l'ordinateur."
            }
        },

        errors: {
            unknownComponent: "Composant inconnu",
            infoPanelNotFound: "Panneau d'information introuvable",
            titleDescRoleNotFound: "Titre, description ou rôle introuvable",
            instructionNotString: "L'instruction doit être une chaîne de caractères.",
            instructionInvalid: "Instruction décodée invalide. Elle doit contenir deux termes : l'opération et l'opérande.",
            invalidOperand: "Opérande invalide",
            memoryNotInteger: "La donnée en mémoire n'est pas un nombre entier valide.",
            unknownOperation: "Opération inconnue",
            memoryDisplayNotFound: "Zone d'affichage de la mémoire introuvable.",
            operandNotValid: "L'opérande n'est pas valide",
            instructionNotValid: "L'instruction n'est pas valide",
            memoryAddressNotValid: "L'adresse en mémoire n'est pas un nombre entier valide.",
            addressNotValid: "L'adresse n'est pas un nombre entier valide."
        }
    },

    /* =========================================================
       ENGLISH
       ========================================================= */
    en: {
        navigation: {
            title: "EDVAC - Von Neumann Architecture",
            home: "Home",
            components: "Components",
            cycle: "Instruction Cycle",
            quiz: "Quiz",
            simulator: "Simulator"
        },
        common: {
            themeToggleAria: "Toggle theme",
            languageAria: "Language",
            pageNotFound: "Page not detected"
        },
        index: {
            hero: {
                discoverComputing: "Discover computing",
                understand: "Understanding Von Neumann architecture",
                how: "How does a computer manage to execute a program? Discover the main principles of how it works: the processor, memory, information exchanges, and the instruction cycle.",
                discoverComponents: "Discover components",
                explore: "Explore the site"
            },
            explorer: {
                functioning: "How it works in brief",
                essential: "The essential elements",
                architecture: "In this architecture, instructions and data are stored in memory. The processor fetches the instructions, interprets them, and then executes them.",
                processor: "01 · The processor",
                interprets: "It interprets and executes instructions.",
                memory: "02 · Memory",
                keeps: "It stores programs and data.",
                entries: "03 · Input / Output",
                allow: "They allow communication with the outside world."
            },
            discovery: {
                kicker: "Discovery path",
                explore: "Explore the different parts",
                section: "Each section presents one aspect of how the computer works. Click a card to access the corresponding page.",
                components: "Components",
                discover: "Discover the role of the computer's elements.",
                cycle: "Instruction cycle",
                understand: "Understand the stages of executing an instruction.",
                material: "Hardware",
                observe: "Observe the physical organization of the computer.",
                quiz: "Quiz",
                test: "Test your knowledge interactively."
            },
            info: {
                remember: "Key takeaway",
                architecture: "An architecture based on cooperation",
                processor: "The processor, memory, and peripherals have different roles, but they work together. Buses ensure the circulation of data, addresses, and control signals between components."
            }
        },
        composants: {
            intro: {
                title: "Computer components",
                p1: "A computer consists of several components that work together to execute programs and process information.",
                p2: "In Von Neumann architecture, the processor, memory, and input/output devices communicate through various buses.",
                p3: "Click on a component to discover how it works."
            },
            sections: {
                cpu: {
                    title: "1. The processor and its components",
                    p: "The processor (CPU) executes program instructions. It contains several elements that carry out information processing."
                },
                memory: {
                    title: "2. Memory and buses",
                    p: "Memory stores instructions and data. Buses allow different components to communicate with each other."
                },
                hardware: {
                    title: "3. Hardware components",
                    p: "The computer also has physical components that ensure its operation."
                },
                io: {
                    title: "4. Input and output peripherals",
                    p: "Peripherals allow the user to communicate with the computer."
                }
            },
            infoPanel: {
                title: "Component information",
                subtitle: "Discover components",
                defaultDesc: "Select a component above to discover how it works."
            }
        },
        cycle: {
            hero: {
                kicker: "UNDERSTAND THE PROCESSOR",
                title: "The instruction cycle",
                p: "How does a computer execute the instructions of a program? To function, the processor continuously repeats a cycle made of three stages: fetch, decode, and execute.",
                link: "Discover the interactive cycle"
            },
            steps: {
                kicker: "HOW IT WORKS",
                title: "The three stages of the cycle",
                p: "Each instruction successively goes through these three phases.",
                fetch: {
                    title: "Fetch",
                    sub: "Fetch",
                    p1: "The processor retrieves an instruction from RAM. The program counter (PC) indicates the address where this instruction is located.",
                    p2: "The instruction is placed in the instruction register (IR), then the program counter is incremented to prepare the next fetch."
                },
                decode: {
                    title: "Decode",
                    sub: "Decode",
                    p1: "The control unit analyzes the fetched instruction to identify the operation to perform.",
                    p2: "It determines the necessary data and the components that will be involved, such as the ALU or the registers."
                },
                execute: {
                    title: "Execute",
                    sub: "Execute",
                    p1: "The processor performs the requested operation. If the instruction requires a calculation, the ALU performs the arithmetic or logical operation.",
                    p2: "The result is then stored in a register or in memory."
                }
            },
            summary: {
                kicker: "OVERVIEW",
                title: "The cycle in summary",
                fetch: "Retrieval",
                decode: "Analysis",
                execute: "Execution",
                caption: "Once execution is complete, the processor starts the cycle again with the next instruction, unless the program stops."
            },
            example: {
                kicker: "PRACTICAL EXAMPLE",
                title: "Example: performing an addition",
                p: "Let's take a program that must add the numbers 5 and 3.",
                step1: {
                    title: "Fetch",
                    p: "The processor retrieves the instruction <code>ADD 11</code> from memory and places it in the instruction register."
                },
                step2: {
                    title: "Decode",
                    p: "The control unit understands that it must add the content of memory address 11 to the accumulator."
                },
                step3: {
                    title: "Execute",
                    p: "The ALU performs the addition: 5 + 3 = 8. The result is placed in the accumulator."
                }
            },
            simulator: {
                kicker: "EXPERIMENTATION",
                title: "Observe the cycle in action",
                p: "Run the program and watch the processor perform each stage of its instruction cycle.",
                toolbarTitle: "Educational processor",
                toolbarP: "Addition program: 5 + 3",
                tag: "EDVAC",
                stepLabel: "Current step",
                phaseFetch: "Fetch",
                phaseDecode: "Decode",
                phaseExecute: "Execute",
                pcLabel: "PC",
                pcDesc: "Program counter",
                irLabel: "IR",
                irDesc: "Instruction register",
                accLabel: "ACC",
                accDesc: "Accumulator",
                nextButton: "Next step",
                autoButton: "Automatic",
                pauseButton: "Pause",
                resetButton: "Reset",
                memoryTitle: "RAM",
                memoryP: "You can modify values when the cycle is stopped.",
                memoryAddress: "Address",
                memoryValue: "Content",
                memoryCellAria: "Content of memory cell",
                halted: "halted",
                fetch: "fetch",
                decode: "decode",
                execute: "execute"
            },
            roles: {
                kicker: "ARCHITECTURE",
                title: "The role of the components",
                memory: { title: "Memory", p: "Stores the program's instructions and data." },
                pc: { title: "Program counter (PC)", p: "Indicates the address of the next instruction to fetch." },
                ir: { title: "Instruction register (IR)", p: "Stores the currently fetched instruction." },
                control: { title: "Control unit", p: "Decodes instructions and organizes their execution." },
                alu: { title: "ALU", p: "Performs arithmetic and logical operations." },
                bus: { title: "Buses", p: "Allow data and signals to circulate between components." }
            },
            conclusion: {
                kicker: "KEY TAKEAWAY",
                title: "A cyclic operation",
                p: "The instruction cycle allows the processor to fetch, understand, and execute a program's instructions. These three stages repeat continuously to enable the computer to perform the requested tasks."
            },
            footer: "EDVAC · Von Neumann Architecture · Instruction Cycle"
        },
        quiz: {
            questionLabel: "Question",
            nextButton: "Next",
            finishedTitle: "Quiz finished!",
            scoreLabel: "Your score:",
            resetButton: "Start over",
            questions: [
                {
                    question: "What is the fundamental principle of Von Neumann architecture?",
                    answers: [
                        "Instructions and data are stored in the same memory.",
                        "Each component has its own independent memory.",
                        "The processor has no registers.",
                        "Data is stored only in the processor."
                    ],
                    correctAnswer: 0,
                    explanation: "In Von Neumann architecture, instructions and data share the same memory."
                },
                {
                    question: "Which computer is associated with the implementation of this architecture?",
                    answers: ["ENIAC", "EDVAC", "Colossus", "Apple I"],
                    correctAnswer: 1,
                    explanation: "The EDVAC is one of the first computers designed around the stored-program principle."
                },
                {
                    question: "What is the role of the ALU (Arithmetic Logic Unit)?",
                    answers: [
                        "Store instructions.",
                        "Control peripherals.",
                        "Perform arithmetic and logical operations.",
                        "Manage memory only."
                    ],
                    correctAnswer: 2,
                    explanation: "The ALU performs additions, subtractions, and logical operations."
                },
                {
                    question: "Which register contains the address of the next instruction to read?",
                    answers: ["IR (Instruction Register)", "ACC (Accumulator)", "PC (Program Counter)", "ALU"],
                    correctAnswer: 2,
                    explanation: "The PC contains the address of the next instruction to fetch from memory."
                },
                {
                    question: "What is the role of the IR register?",
                    answers: [
                        "Store the instruction currently being processed.",
                        "Store the result of each addition.",
                        "Contain the address of the next instruction.",
                        "Power the processor."
                    ],
                    correctAnswer: 0,
                    explanation: "The IR stores the instruction fetched from memory so that it can be decoded and executed."
                },
                {
                    question: "Which component coordinates the processor's operation?",
                    answers: ["RAM.", "The control unit.", "The hard drive.", "The screen."],
                    correctAnswer: 1,
                    explanation: "The control unit interprets instructions and coordinates the operations of the various components."
                },
                {
                    question: "What is the first stage of the instruction cycle?",
                    answers: ["Execute", "Decode", "Fetch", "Store"],
                    correctAnswer: 2,
                    explanation: "Fetch consists of retrieving the instruction from memory, generally at the address indicated by the PC."
                },
                {
                    question: "What happens during the Decode stage?",
                    answers: [
                        "The processor retrieves the instruction.",
                        "The processor interprets the instruction to determine the operation to perform.",
                        "The processor displays the result on screen.",
                        "The processor erases memory."
                    ],
                    correctAnswer: 1,
                    explanation: "Decode identifies the requested operation and its possible operands."
                },
                {
                    question: "What is the address bus used for?",
                    answers: [
                        "To carry calculation results.",
                        "To transmit the addresses of data or instructions.",
                        "To power components.",
                        "To decode instructions."
                    ],
                    correctAnswer: 1,
                    explanation: "The address bus indicates the memory location the processor wishes to access."
                },
                {
                    question: "In a Von Neumann architecture, what do instructions and data share?",
                    answers: [
                        "The same PC register.",
                        "The same arithmetic unit.",
                        "The same memory.",
                        "The same address bus only."
                    ],
                    correctAnswer: 2,
                    explanation: "Instructions and data are stored in a common memory, which characterizes this architecture."
                },
                {
                    question: "Once a computer has finished all its calculations, what does it deserve?",
                    answers: [
                        "A well-deserved break.",
                        "A small reward for its efforts.",
                        "One last click to celebrate its work."
                    ],
                    correct: 2,
                    surprise: true,
                    explanation: "The computer has worked hard, it deserves one last click!"
                }
            ]
        },
        simulator: {
            heading: {
                eyebrow: "SIMULATION ENVIRONMENT",
                title: "VN-8 Simulator",
                p: "An 8-bit educational processor based on Von Neumann architecture."
            },
            cpuStatus: {
                label: "CPU STATE",
                stopped: "CPU state : Stopped",
                running: "CPU state : Running"
            },
            controls: {
                title: "Commands",
                run: "▶ Run",
                pause: "Ⅱ Pause",
                step: "⇥ Step",
                stop: "■ Stop",
                clearMemory: "Clear memory"
            },
            frequencies: {
                loadingLabel: "Loading frequency",
                cpuLabel: "CPU frequency",
                bytesPerSec: "byte/s",
                bytesPerSecPlural: "bytes/s",
                instrPerSec: "instruction/s",
                instrPerSecPlural: "instructions/s"
            },
            registers: {
                title: "CPU Registers",
                pcName: "PROGRAM COUNTER",
                pcDesc: "Next address",
                irName: "INSTRUCTION REGISTER",
                irDesc: "Current instruction",
                accName: "ACCUMULATOR",
                accDesc: "Result of operations"
            },
            memory: {
                eyebrow: "MAIN MEMORY",
                title: "RAM — Random Access Memory",
                capacity: "256 BYTES",
                description: "Addresses from 0 to 255 · Each cell holds one byte.",
                legendMemory: "Memory",
                legendActive: "Active address",
                cellAria: "Value at address"
            },
            program: {
                title: "Program editor",
                description: "Write or import your assembly program.",
                placeholder: "LOADI 5\nSTORE 10\nLOADI 7\nADD 10\nSTORE 11\nHALT",
                importLabel: "↑ Import a .txt file",
                compileButton: "Compile and load →",
                statusWaiting: "Waiting for a program.",
                statusCompiled: "Code compiled without errors.",
                statusLoaded: "Program loaded into memory.",
                statusTooBig: "Program too large for RAM (256 bytes maximum).",
                statusFileImported: "File imported.",
                statusFileError: "Error reading the file.",
                statusWrongExtension: "Please select a .txt file",
                errorHaltOperand: "HALT does not expect an operand",
                errorUnknownInstruction: "unknown instruction",
                errorInvalidOperand: "invalid operand",
                errorLine: "ERROR line"
            },
            footer: "VN-8 · 8-bit educational CPU · EDVAC project"
        },
        componentsData: {
            alu: {
                name: "Arithmetic Logic Unit (ALU)",
                description: "Performs arithmetic operations (addition, subtraction...) and logical operations (AND, OR, NOT...).",
                role: "It carries out the calculations and comparisons required to execute instructions."
            },
            "control-unit": {
                name: "Control Unit",
                description: "It directs and coordinates the processor's operation.",
                role: "It decodes instructions and sends control signals to other components."
            },
            acc: {
                name: "Accumulator (ACC)",
                description: "Internal processor register used to temporarily store the results of operations.",
                role: "It notably stores the results produced by the ALU."
            },
            pc: {
                name: "Program Counter (PC)",
                description: "Register containing the address of the next instruction to read from memory.",
                role: "It allows the processor to follow the program's execution order."
            },
            ir: {
                name: "Instruction Register (IR)",
                description: "Register that contains the instruction currently being processed.",
                role: "It stores the instruction fetched from memory during its decoding and execution."
            },
            memory: {
                name: "Main Memory",
                description: "It contains the program instructions as well as the data used.",
                role: "It allows the processor to read and write information."
            },
            "data-bus": {
                name: "Data Bus",
                description: "Set of lines used to carry data between components.",
                role: "It carries the values exchanged between the processor, memory, and peripherals."
            },
            "address-bus": {
                name: "Address Bus",
                description: "Set of lines used to transmit addresses of memory cells or peripherals.",
                role: "It indicates where data should be read or written."
            },
            "control-bus": {
                name: "Control Bus",
                description: "Set of lines carrying control and synchronization signals.",
                role: "It notably allows signaling a read or write in memory."
            },
            "input-output": {
                name: "Input / Output",
                description: "Set of devices allowing the computer to communicate with the outside world.",
                role: "Inputs transmit information to the computer; outputs return the results."
            },
            motherboard: {
                name: "Motherboard",
                description: "Main printed circuit board of the computer on which the various components are connected.",
                role: "It ensures connections and data exchanges between hardware components."
            },
            cpu: {
                name: "Processor (CPU)",
                description: "Component that executes program instructions and performs processing.",
                role: "It interprets and executes instructions by coordinating the computer's operations."
            },
            ram: {
                name: "Random Access Memory (RAM)",
                description: "Fast and volatile memory that temporarily stores the programs and data currently in use.",
                role: "It quickly provides the processor with the data and instructions needed for processing."
            },
            storage: {
                name: "Storage (SSD / HDD)",
                description: "Device allowing long-term storage of files, programs, and the operating system.",
                role: "It saves data even when the computer is turned off."
            },
            gpu: {
                name: "Graphics Card (GPU)",
                description: "Component specialized in processing graphical data and parallel calculations.",
                role: "It produces the images to be displayed on the screen."
            },
            psu: {
                name: "Power Supply Unit",
                description: "Component that converts mains electrical current into voltages suitable for the computer's components.",
                role: "It provides the electrical energy necessary for the machine to function."
            },
            cooling: {
                name: "Cooling System",
                description: "Set of devices allowing heat produced by components to be evacuated.",
                role: "It keeps components at an appropriate operating temperature."
            },
            "optical-drive": {
                name: "Optical Drive",
                description: "Peripheral capable of reading and sometimes burning optical discs such as CDs, DVDs, and Blu-rays.",
                role: "It allows access to data stored on optical media."
            },
            "expansion-card": {
                name: "Expansion Card",
                description: "Electronic card added to the motherboard to bring new features to the computer.",
                role: "It notably allows adding network, audio, or graphics capabilities."
            },
            monitor: {
                name: "Monitor",
                description: "Output peripheral that displays the visual information produced by the computer.",
                role: "It allows the user to visualize the results of processing."
            },
            keyboard: {
                name: "Keyboard",
                description: "Input peripheral made of keys allowing text and commands to be entered.",
                role: "It transmits the user's input to the computer."
            },
            mouse: {
                name: "Mouse",
                description: "Pointing peripheral allowing a cursor to be moved and actions to be performed on screen.",
                role: "It transmits the user's movements and clicks to the computer."
            }
        },
        errors: {
            unknownComponent: "Unknown component",
            infoPanelNotFound: "Information panel not found",
            titleDescRoleNotFound: "Title, description or role not found",
            instructionNotString: "The instruction must be a character string.",
            instructionInvalid: "Decoded instruction invalid. It must contain two terms: the operation and the operand.",
            invalidOperand: "Invalid operand",
            memoryNotInteger: "The data in memory is not a valid integer.",
            unknownOperation: "Unknown operation",
            memoryDisplayNotFound: "Memory display area not found.",
            operandNotValid: "The operand is not valid",
            instructionNotValid: "The instruction is not valid",
            memoryAddressNotValid: "The memory address is not a valid integer.",
            addressNotValid: "The address is not a valid integer."
        }
    },

    /* =========================================================
       DEUTSCH
       ========================================================= */
    de: {
        navigation: {
            title: "EDVAC – Von-Neumann-Architektur",
            home: "Startseite",
            components: "Komponenten",
            cycle: "Befehlszyklus",
            quiz: "Quiz",
            simulator: "Simulator"
        },
        common: {
            themeToggleAria: "Design wechseln",
            languageAria: "Sprache",
            pageNotFound: "Seite nicht erkannt"
        },
        index: {
            hero: {
                discoverComputing: "Informatik entdecken",
                understand: "Die Von-Neumann-Architektur verstehen",
                how: "Wie schafft es ein Computer, ein Programm auszuführen? Entdecke die Hauptprinzipien seiner Funktionsweise: den Prozessor, den Speicher, den Informationsaustausch und den Befehlszyklus.",
                discoverComponents: "Komponenten entdecken",
                explore: "Website erkunden"
            },
            explorer: {
                functioning: "Funktionsweise in Kürze",
                essential: "Die wesentlichen Elemente",
                architecture: "In dieser Architektur werden Befehle und Daten im Speicher abgelegt. Der Prozessor holt die Befehle, interpretiert sie und führt sie dann aus.",
                processor: "01 · Der Prozessor",
                interprets: "Er interpretiert und führt Befehle aus.",
                memory: "02 · Der Speicher",
                keeps: "Er speichert Programme und Daten.",
                entries: "03 · Ein- / Ausgabe",
                allow: "Sie ermöglichen die Kommunikation mit der Außenwelt."
            },
            discovery: {
                kicker: "Entdeckungspfad",
                explore: "Entdecke die verschiedenen Teile",
                section: "Jeder Abschnitt stellt einen Teil der Funktionsweise des Computers vor. Klicke auf eine Karte, um zur entsprechenden Seite zu gelangen.",
                components: "Die Komponenten",
                discover: "Die Rolle der Elemente des Computers entdecken.",
                cycle: "Der Befehlszyklus",
                understand: "Die Ausführungsschritte eines Befehls verstehen.",
                material: "Die Hardware",
                observe: "Die physische Organisation des Computers beobachten.",
                quiz: "Das Quiz",
                test: "Sein Wissen interaktiv testen."
            },
            info: {
                remember: "Merken",
                architecture: "Eine auf Zusammenarbeit basierende Architektur",
                processor: "Prozessor, Speicher und Peripheriegeräte haben unterschiedliche Rollen, arbeiten aber zusammen. Busse gewährleisten die Zirkulation von Daten, Adressen und Steuersignalen zwischen den Komponenten."
            }
        },
        composants: {
            intro: {
                title: "Die Komponenten des Computers",
                p1: "Ein Computer besteht aus mehreren Komponenten, die zusammenarbeiten, um Programme auszuführen und Informationen zu verarbeiten.",
                p2: "In der Von-Neumann-Architektur kommunizieren Prozessor, Speicher und Ein-/Ausgabegeräte über verschiedene Busse.",
                p3: "Klicke auf eine Komponente, um ihre Funktionsweise zu entdecken."
            },
            sections: {
                cpu: {
                    title: "1. Der Prozessor und seine Komponenten",
                    p: "Der Prozessor (CPU) führt die Befehle der Programme aus. Er enthält mehrere Elemente, die die Verarbeitung von Informationen sicherstellen."
                },
                memory: {
                    title: "2. Der Speicher und die Busse",
                    p: "Der Speicher bewahrt Befehle und Daten auf. Die Busse ermöglichen die Kommunikation zwischen den verschiedenen Komponenten."
                },
                hardware: {
                    title: "3. Die Hardware-Komponenten",
                    p: "Der Computer besitzt auch physische Komponenten, die seine Funktionsweise sicherstellen."
                },
                io: {
                    title: "4. Die Ein- und Ausgabe-Peripheriegeräte",
                    p: "Die Peripheriegeräte ermöglichen dem Benutzer die Kommunikation mit dem Computer."
                }
            },
            infoPanel: {
                title: "Informationen zur Komponente",
                subtitle: "Entdecke die Komponenten",
                defaultDesc: "Wähle oben eine Komponente aus, um ihre Funktionsweise zu entdecken."
            }
        },
        cycle: {
            hero: {
                kicker: "DEN PROZESSOR VERSTEHEN",
                title: "Der Befehlszyklus",
                p: "Wie führt ein Computer die Befehle eines Programms aus? Um zu funktionieren, wiederholt der Prozessor kontinuierlich einen Zyklus aus drei Schritten: Abruf, Dekodierung und Ausführung.",
                link: "Den interaktiven Zyklus entdecken"
            },
            steps: {
                kicker: "FUNKTIONSWEISE",
                title: "Die drei Schritte des Zyklus",
                p: "Jeder Befehl durchläuft nacheinander diese drei Phasen.",
                fetch: {
                    title: "Abruf",
                    sub: "Fetch",
                    p1: "Der Prozessor holt einen Befehl aus dem Arbeitsspeicher. Der Befehlszähler (PC) gibt die Adresse an, an der sich dieser Befehl befindet.",
                    p2: "Der Befehl wird in das Befehlsregister (IR) geladen, dann wird der Befehlszähler erhöht, um den nächsten Abruf vorzubereiten."
                },
                decode: {
                    title: "Dekodierung",
                    sub: "Decode",
                    p1: "Die Steuereinheit analysiert den abgerufenen Befehl, um die auszuführende Operation zu identifizieren.",
                    p2: "Sie bestimmt die benötigten Daten und die Komponenten, die eingreifen müssen, wie die ALU oder die Register."
                },
                execute: {
                    title: "Ausführung",
                    sub: "Execute",
                    p1: "Der Prozessor führt die angeforderte Operation aus. Wenn der Befehl eine Berechnung erfordert, führt die ALU die arithmetische oder logische Operation durch.",
                    p2: "Das Ergebnis wird dann in einem Register oder im Speicher abgelegt."
                }
            },
            summary: {
                kicker: "ÜBERBLICK",
                title: "Der Zyklus in der Zusammenfassung",
                fetch: "Abruf",
                decode: "Analyse",
                execute: "Ausführung",
                caption: "Nach Abschluss der Ausführung beginnt der Prozessor den Zyklus mit dem nächsten Befehl erneut, es sei denn, das Programm wird angehalten."
            },
            example: {
                kicker: "PRAXISBEISPIEL",
                title: "Beispiel: eine Addition durchführen",
                p: "Nehmen wir ein Programm, das die Zahlen 5 und 3 addieren soll.",
                step1: {
                    title: "Abruf",
                    p: "Der Prozessor holt den Befehl <code>ADD 11</code> aus dem Speicher und legt ihn in das Befehlsregister."
                },
                step2: {
                    title: "Dekodierung",
                    p: "Die Steuereinheit versteht, dass der Inhalt der Speicheradresse 11 zum Akkumulator addiert werden muss."
                },
                step3: {
                    title: "Ausführung",
                    p: "Die ALU führt die Addition durch: 5 + 3 = 8. Das Ergebnis wird in den Akkumulator gelegt."
                }
            },
            simulator: {
                kicker: "EXPERIMENTIEREN",
                title: "Den Zyklus in Aktion beobachten",
                p: "Starte das Programm und beobachte, wie der Prozessor jeden Schritt seines Befehlszyklus ausführt.",
                toolbarTitle: "Pädagogischer Prozessor",
                toolbarP: "Additionsprogramm: 5 + 3",
                tag: "EDVAC",
                stepLabel: "Aktueller Schritt",
                phaseFetch: "Fetch",
                phaseDecode: "Decode",
                phaseExecute: "Execute",
                pcLabel: "PC",
                pcDesc: "Befehlszähler",
                irLabel: "IR",
                irDesc: "Befehlsregister",
                accLabel: "ACC",
                accDesc: "Akkumulator",
                nextButton: "Nächster Schritt",
                autoButton: "Automatisch",
                pauseButton: "Pause",
                resetButton: "Zurücksetzen",
                memoryTitle: "Arbeitsspeicher",
                memoryP: "Du kannst die Werte ändern, wenn der Zyklus angehalten ist.",
                memoryAddress: "Adresse",
                memoryValue: "Inhalt",
                memoryCellAria: "Inhalt der Speicherzelle",
                halted: "halted",
                fetch: "fetch",
                decode: "decode",
                execute: "execute"
            },
            roles: {
                kicker: "ARCHITEKTUR",
                title: "Die Rolle der Komponenten",
                memory: { title: "Der Speicher", p: "Bewahrt die Befehle und Daten des Programms auf." },
                pc: { title: "Der Befehlszähler (PC)", p: "Gibt die Adresse des nächsten abzurufenden Befehls an." },
                ir: { title: "Das Befehlsregister (IR)", p: "Bewahrt den aktuell abgerufenen Befehl auf." },
                control: { title: "Die Steuereinheit", p: "Dekodiert Befehle und organisiert ihre Ausführung." },
                alu: { title: "Die ALU", p: "Führt arithmetische und logische Operationen durch." },
                bus: { title: "Die Busse", p: "Ermöglichen die Zirkulation von Daten und Signalen zwischen den Komponenten." }
            },
            conclusion: {
                kicker: "MERKEN",
                title: "Eine zyklische Funktionsweise",
                p: "Der Befehlszyklus ermöglicht es dem Prozessor, die Befehle eines Programms abzurufen, zu verstehen und auszuführen. Diese drei Schritte wiederholen sich kontinuierlich, damit der Computer die angeforderten Aufgaben erledigen kann."
            },
            footer: "EDVAC · Von-Neumann-Architektur · Befehlszyklus"
        },
        quiz: {
            questionLabel: "Frage",
            nextButton: "Weiter",
            finishedTitle: "Quiz beendet!",
            scoreLabel: "Dein Ergebnis:",
            resetButton: "Neu starten",
            questions: [
                {
                    question: "Was ist das Grundprinzip der Von-Neumann-Architektur?",
                    answers: [
                        "Befehle und Daten werden im selben Speicher gespeichert.",
                        "Jede Komponente hat ihren eigenen unabhängigen Speicher.",
                        "Der Prozessor hat keine Register.",
                        "Daten werden nur im Prozessor gespeichert."
                    ],
                    correctAnswer: 0,
                    explanation: "In der Von-Neumann-Architektur teilen sich Befehle und Daten denselben Speicher."
                },
                {
                    question: "Welcher Computer ist mit der Umsetzung dieser Architektur verbunden?",
                    answers: ["ENIAC", "EDVAC", "Colossus", "Apple I"],
                    correctAnswer: 1,
                    explanation: "Der EDVAC ist einer der ersten Computer, die nach dem Prinzip des gespeicherten Programms entworfen wurden."
                },
                {
                    question: "Was ist die Rolle der ALU (Arithmetisch-logische Einheit)?",
                    answers: [
                        "Befehle speichern.",
                        "Peripheriegeräte steuern.",
                        "Arithmetische und logische Operationen durchführen.",
                        "Nur den Speicher verwalten."
                    ],
                    correctAnswer: 2,
                    explanation: "Die ALU führt insbesondere Additionen, Subtraktionen und logische Operationen durch."
                },
                {
                    question: "Welches Register enthält die Adresse des nächsten zu lesenden Befehls?",
                    answers: ["IR (Instruction Register)", "ACC (Accumulator)", "PC (Program Counter)", "ALU"],
                    correctAnswer: 2,
                    explanation: "Der PC enthält die Adresse des nächsten aus dem Speicher abzurufenden Befehls."
                },
                {
                    question: "Was ist die Rolle des IR-Registers?",
                    answers: [
                        "Den aktuell verarbeiteten Befehl aufbewahren.",
                        "Das Ergebnis jeder Addition speichern.",
                        "Die Adresse des nächsten Befehls enthalten.",
                        "Den Prozessor mit Strom versorgen."
                    ],
                    correctAnswer: 0,
                    explanation: "Das IR bewahrt den aus dem Speicher abgerufenen Befehl auf, damit er dekodiert und ausgeführt werden kann."
                },
                {
                    question: "Welche Komponente koordiniert die Funktionsweise des Prozessors?",
                    answers: ["Der Arbeitsspeicher.", "Die Steuereinheit.", "Die Festplatte.", "Der Bildschirm."],
                    correctAnswer: 1,
                    explanation: "Die Steuereinheit interpretiert Befehle und koordiniert die Operationen der verschiedenen Komponenten."
                },
                {
                    question: "Was ist der erste Schritt des Befehlszyklus?",
                    answers: ["Execute", "Decode", "Fetch", "Store"],
                    correctAnswer: 2,
                    explanation: "Fetch besteht darin, den Befehl aus dem Speicher abzurufen, in der Regel an der vom PC angegebenen Adresse."
                },
                {
                    question: "Was passiert während des Decode-Schritts?",
                    answers: [
                        "Der Prozessor ruft den Befehl ab.",
                        "Der Prozessor interpretiert den Befehl, um die auszuführende Operation zu bestimmen.",
                        "Der Prozessor zeigt das Ergebnis auf dem Bildschirm an.",
                        "Der Prozessor löscht den Speicher."
                    ],
                    correctAnswer: 1,
                    explanation: "Decode ermöglicht die Identifizierung der angeforderten Operation und ihrer möglichen Operanden."
                },
                {
                    question: "Wozu dient der Adressbus?",
                    answers: [
                        "Zum Transportieren von Berechnungsergebnissen.",
                        "Zum Übertragen der Adressen von Daten oder Befehlen.",
                        "Zur Stromversorgung der Komponenten.",
                        "Zum Dekodieren von Befehlen."
                    ],
                    correctAnswer: 1,
                    explanation: "Der Adressbus gibt die Speicherstelle an, auf die der Prozessor zugreifen möchte."
                },
                {
                    question: "Was teilen sich Befehle und Daten in einer Von-Neumann-Architektur?",
                    answers: [
                        "Dasselbe PC-Register.",
                        "Dieselbe arithmetische Einheit.",
                        "Denselben Speicher.",
                        "Nur denselben Adressbus."
                    ],
                    correctAnswer: 2,
                    explanation: "Befehle und Daten werden in einem gemeinsamen Speicher gespeichert, was diese Architektur charakterisiert."
                },
                {
                    question: "Was verdient ein Computer, wenn er alle seine Berechnungen abgeschlossen hat?",
                    answers: [
                        "Eine wohlverdiente Pause.",
                        "Eine kleine Belohnung für seine Mühe.",
                        "Einen letzten Klick, um seine Arbeit zu feiern."
                    ],
                    correct: 2,
                    surprise: true,
                    explanation: "Der Computer hat gute Arbeit geleistet, er verdient einen letzten Klick!"
                }
            ]
        },
        simulator: {
            heading: {
                eyebrow: "SIMULATIONSUMGEBUNG",
                title: "VN-8 Simulator",
                p: "Ein pädagogischer 8-Bit-Prozessor basierend auf der Von-Neumann-Architektur."
            },
            cpuStatus: {
                label: "PROZESSORZUSTAND",
                stopped: "CPU state : Stopped",
                running: "CPU state : Running"
            },
            controls: {
                title: "Steuerung",
                run: "▶ Run",
                pause: "Ⅱ Pause",
                step: "⇥ Step",
                stop: "■ Stop",
                clearMemory: "Speicher löschen"
            },
            frequencies: {
                loadingLabel: "Ladefrequenz",
                cpuLabel: "Prozessorfrequenz",
                bytesPerSec: "Byte/s",
                bytesPerSecPlural: "Bytes/s",
                instrPerSec: "Befehl/s",
                instrPerSecPlural: "Befehle/s"
            },
            registers: {
                title: "CPU-Register",
                pcName: "PROGRAM COUNTER",
                pcDesc: "Nächste Adresse",
                irName: "INSTRUCTION REGISTER",
                irDesc: "Aktueller Befehl",
                accName: "ACCUMULATOR",
                accDesc: "Ergebnis der Operationen"
            },
            memory: {
                eyebrow: "MAIN MEMORY",
                title: "Arbeitsspeicher — RAM",
                capacity: "256 BYTES",
                description: "Adressen von 0 bis 255 · Jede Zelle enthält ein Byte.",
                legendMemory: "Speicher",
                legendActive: "Aktive Adresse",
                cellAria: "Wert an Adresse"
            },
            program: {
                title: "Programmeditor",
                description: "Schreibe oder importiere dein Assemblerprogramm.",
                placeholder: "LOADI 5\nSTORE 10\nLOADI 7\nADD 10\nSTORE 11\nHALT",
                importLabel: "↑ .txt-Datei importieren",
                compileButton: "Kompilieren und laden →",
                statusWaiting: "Warte auf ein Programm.",
                statusCompiled: "Code fehlerfrei kompiliert.",
                statusLoaded: "Programm in den Speicher geladen.",
                statusTooBig: "Programm zu groß für den RAM (maximal 256 Bytes).",
                statusFileImported: "Datei importiert.",
                statusFileError: "Fehler beim Lesen der Datei.",
                statusWrongExtension: "Bitte wähle eine .txt-Datei aus",
                errorHaltOperand: "HALT erwartet kein Operand",
                errorUnknownInstruction: "unbekannter Befehl",
                errorInvalidOperand: "ungültiger Operand",
                errorLine: "ERROR line"
            },
            footer: "VN-8 · 8-Bit-Lern-CPU · EDVAC-Projekt"
        },
        componentsData: {
            alu: {
                name: "Arithmetisch-logische Einheit (ALU)",
                description: "Führt arithmetische Operationen (Addition, Subtraktion...) und logische Operationen (UND, ODER, NICHT...) durch.",
                role: "Sie führt die Berechnungen und Vergleiche durch, die zur Ausführung von Befehlen erforderlich sind."
            },
            "control-unit": {
                name: "Steuereinheit",
                description: "Sie leitet und koordiniert die Funktionsweise des Prozessors.",
                role: "Sie dekodiert Befehle und sendet Steuersignale an die anderen Komponenten."
            },
            acc: {
                name: "Akkumulator (ACC)",
                description: "Internes Prozessorregister zur temporären Speicherung der Ergebnisse von Operationen.",
                role: "Es bewahrt insbesondere die von der ALU erzeugten Ergebnisse auf."
            },
            pc: {
                name: "Befehlszähler (PC)",
                description: "Register, das die Adresse des nächsten aus dem Speicher zu lesenden Befehls enthält.",
                role: "Es ermöglicht dem Prozessor, der Ausführungsreihenfolge des Programms zu folgen."
            },
            ir: {
                name: "Befehlsregister (IR)",
                description: "Register, das den aktuell in Bearbeitung befindlichen Befehl enthält.",
                role: "Es bewahrt den aus dem Speicher abgerufenen Befehl während seiner Dekodierung und Ausführung auf."
            },
            memory: {
                name: "Hauptspeicher",
                description: "Er enthält die Befehle der Programme sowie die verwendeten Daten.",
                role: "Er ermöglicht dem Prozessor, Informationen zu lesen und zu schreiben."
            },
            "data-bus": {
                name: "Datenbus",
                description: "Gruppe von Leitungen zum Transport von Daten zwischen den Komponenten.",
                role: "Er transportiert die zwischen Prozessor, Speicher und Peripheriegeräten ausgetauschten Werte."
            },
            "address-bus": {
                name: "Adressbus",
                description: "Gruppe von Leitungen zur Übertragung der Adressen von Speicherzellen oder Peripheriegeräten.",
                role: "Er gibt an, wo die Daten gelesen oder geschrieben werden müssen."
            },
            "control-bus": {
                name: "Steuerbus",
                description: "Gruppe von Leitungen zum Transport von Steuer- und Synchronisationssignalen.",
                role: "Er ermöglicht insbesondere das Signalisieren eines Lese- oder Schreibvorgangs im Speicher."
            },
            "input-output": {
                name: "Ein- / Ausgabe",
                description: "Gesamtheit der Geräte, die dem Computer die Kommunikation mit der Außenwelt ermöglichen.",
                role: "Eingaben übertragen Informationen an den Computer; Ausgaben geben die Ergebnisse zurück."
            },
            motherboard: {
                name: "Hauptplatine",
                description: "Hauptplatine des Computers, auf der die verschiedenen Komponenten angeschlossen sind.",
                role: "Sie gewährleistet die Verbindungen und den Datenaustausch zwischen den Hardware-Komponenten."
            },
            cpu: {
                name: "Prozessor (CPU)",
                description: "Komponente, die die Befehle der Programme ausführt und die Verarbeitung durchführt.",
                role: "Er interpretiert und führt Befehle aus, indem er die Operationen des Computers koordiniert."
            },
            ram: {
                name: "Arbeitsspeicher (RAM)",
                description: "Schneller und flüchtiger Speicher, der die aktuell verwendeten Programme und Daten vorübergehend aufbewahrt.",
                role: "Er liefert dem Prozessor schnell die für die Verarbeitung benötigten Daten und Befehle."
            },
            storage: {
                name: "Speicher (SSD / HDD)",
                description: "Gerät zur dauerhaften Aufbewahrung von Dateien, Programmen und dem Betriebssystem.",
                role: "Es sichert Daten auch dann, wenn der Computer ausgeschaltet ist."
            },
            gpu: {
                name: "Grafikkarte (GPU)",
                description: "Komponente, die auf die Verarbeitung von Grafikdaten und parallele Berechnungen spezialisiert ist.",
                role: "Sie erzeugt die auf dem Bildschirm anzuzeigenden Bilder."
            },
            psu: {
                name: "Netzteil",
                description: "Komponente, die den Netzstrom in für die Computerkomponenten geeignete Spannungen umwandelt.",
                role: "Es liefert die für den Betrieb der Maschine notwendige elektrische Energie."
            },
            cooling: {
                name: "Kühlsystem",
                description: "Gesamtheit der Geräte zur Ableitung der von den Komponenten erzeugten Wärme.",
                role: "Es hält die Komponenten auf einer geeigneten Betriebstemperatur."
            },
            "optical-drive": {
                name: "Optisches Laufwerk",
                description: "Peripheriegerät, das optische Datenträger wie CDs, DVDs und Blu-rays lesen und manchmal brennen kann.",
                role: "Es ermöglicht den Zugriff auf auf optischen Medien gespeicherte Daten."
            },
            "expansion-card": {
                name: "Erweiterungskarte",
                description: "Elektronische Karte, die der Hauptplatine hinzugefügt wird, um dem Computer neue Funktionen zu verleihen.",
                role: "Sie ermöglicht insbesondere das Hinzufügen von Netzwerk-, Audio- oder Grafikfunktionen."
            },
            monitor: {
                name: "Bildschirm",
                description: "Ausgabegerät, das die vom Computer erzeugten visuellen Informationen anzeigt.",
                role: "Es ermöglicht dem Benutzer, die Ergebnisse der Verarbeitung zu visualisieren."
            },
            keyboard: {
                name: "Tastatur",
                description: "Eingabegerät aus Tasten, mit dem Text und Befehle eingegeben werden können.",
                role: "Sie überträgt die Eingaben des Benutzers an den Computer."
            },
            mouse: {
                name: "Maus",
                description: "Zeigegerät, mit dem ein Cursor bewegt und Aktionen auf dem Bildschirm ausgeführt werden können.",
                role: "Sie überträgt die Bewegungen und Klicks des Benutzers an den Computer."
            }
        },
        errors: {
            unknownComponent: "Unbekannte Komponente",
            infoPanelNotFound: "Informationspanel nicht gefunden",
            titleDescRoleNotFound: "Titel, Beschreibung oder Rolle nicht gefunden",
            instructionNotString: "Der Befehl muss eine Zeichenkette sein.",
            instructionInvalid: "Dekodierter Befehl ungültig. Er muss zwei Begriffe enthalten: die Operation und den Operanden.",
            invalidOperand: "Ungültiger Operand",
            memoryNotInteger: "Die Daten im Speicher sind keine gültige ganze Zahl.",
            unknownOperation: "Unbekannte Operation",
            memoryDisplayNotFound: "Speicheranzeigebereich nicht gefunden.",
            operandNotValid: "Der Operand ist nicht gültig",
            instructionNotValid: "Der Befehl ist nicht gültig",
            memoryAddressNotValid: "Die Speicheradresse ist keine gültige ganze Zahl.",
            addressNotValid: "Die Adresse ist keine gültige ganze Zahl."
        }
    },

    /* =========================================================
       ESPAÑOL
       ========================================================= */
    es: {
        navigation: {
            title: "EDVAC - Arquitectura de Von Neumann",
            home: "Inicio",
            components: "Componentes",
            cycle: "Ciclo de instrucción",
            quiz: "Cuestionario",
            simulator: "Simulador"
        },
        common: {
            themeToggleAria: "Cambiar tema",
            languageAria: "Idioma",
            pageNotFound: "Página no detectada"
        },
        index: {
            hero: {
                discoverComputing: "Descubrir la informática",
                understand: "Comprender la arquitectura de Von Neumann",
                how: "¿Cómo consigue un ordenador ejecutar un programa? Descubre los grandes principios de su funcionamiento: el procesador, la memoria, los intercambios de información y el ciclo de instrucción.",
                discoverComponents: "Descubrir los componentes",
                explore: "Explorar el sitio"
            },
            explorer: {
                functioning: "El funcionamiento en breve",
                essential: "Los elementos esenciales",
                architecture: "En esta arquitectura, las instrucciones y los datos se almacenan en la memoria. El procesador va a buscar las instrucciones, las interpreta y luego las ejecuta.",
                processor: "01 · El procesador",
                interprets: "Interpreta y ejecuta las instrucciones.",
                memory: "02 · La memoria",
                keeps: "Conserva los programas y los datos.",
                entries: "03 · Entradas / salidas",
                allow: "Permiten comunicarse con el exterior."
            },
            discovery: {
                kicker: "Recorrido de descubrimiento",
                explore: "Explora las diferentes partes",
                section: "Cada sección presenta una parte del funcionamiento del ordenador. Haz clic en una tarjeta para acceder a la página correspondiente.",
                components: "Los componentes",
                discover: "Descubrir el papel de los elementos del ordenador.",
                cycle: "El ciclo de instrucción",
                understand: "Comprender las etapas de ejecución de una instrucción.",
                material: "El hardware",
                observe: "Observar la organización física del ordenador.",
                quiz: "El cuestionario",
                test: "Poner a prueba tus conocimientos de forma interactiva."
            },
            info: {
                remember: "Para recordar",
                architecture: "Una arquitectura basada en la cooperación",
                processor: "El procesador, la memoria y los periféricos tienen roles diferentes, pero trabajan juntos. Los buses aseguran la circulación de datos, direcciones y señales de control entre los componentes."
            }
        },
        composants: {
            intro: {
                title: "Los componentes del ordenador",
                p1: "Un ordenador está formado por varios componentes que trabajan juntos para ejecutar programas y procesar información.",
                p2: "En la arquitectura de Von Neumann, el procesador, la memoria y los dispositivos de entrada/salida se comunican gracias a diferentes buses.",
                p3: "Haz clic en un componente para descubrir su funcionamiento."
            },
            sections: {
                cpu: {
                    title: "1. El procesador y sus componentes",
                    p: "El procesador (CPU) ejecuta las instrucciones de los programas. Contiene varios elementos que aseguran el procesamiento de la información."
                },
                memory: {
                    title: "2. La memoria y los buses",
                    p: "La memoria conserva las instrucciones y los datos. Los buses permiten que los diferentes componentes se comuniquen entre sí."
                },
                hardware: {
                    title: "3. Los componentes hardware",
                    p: "El ordenador también posee componentes físicos que aseguran su funcionamiento."
                },
                io: {
                    title: "4. Los periféricos de entrada y salida",
                    p: "Los periféricos permiten al usuario comunicarse con el ordenador."
                }
            },
            infoPanel: {
                title: "Información sobre el componente",
                subtitle: "Descubre los componentes",
                defaultDesc: "Selecciona un componente arriba para descubrir su funcionamiento."
            }
        },
        cycle: {
            hero: {
                kicker: "COMPRENDER EL PROCESADOR",
                title: "El ciclo de instrucción",
                p: "¿Cómo ejecuta un ordenador las instrucciones de un programa? Para funcionar, el procesador repite continuamente un ciclo compuesto por tres etapas: carga, decodificación y ejecución.",
                link: "Descubrir el ciclo interactivo"
            },
            steps: {
                kicker: "FUNCIONAMIENTO",
                title: "Las tres etapas del ciclo",
                p: "Cada instrucción pasa sucesivamente por estas tres fases.",
                fetch: {
                    title: "Carga",
                    sub: "Fetch",
                    p1: "El procesador recupera una instrucción de la memoria RAM. El contador de programa (PC) indica la dirección donde se encuentra esta instrucción.",
                    p2: "La instrucción se coloca en el registro de instrucción (IR), luego el contador de programa se incrementa para preparar la siguiente recuperación."
                },
                decode: {
                    title: "Decodificación",
                    sub: "Decode",
                    p1: "La unidad de control analiza la instrucción recuperada para identificar la operación a realizar.",
                    p2: "Determina los datos necesarios y los componentes que deberán intervenir, como la ALU o los registros."
                },
                execute: {
                    title: "Ejecución",
                    sub: "Execute",
                    p1: "El procesador realiza la operación solicitada. Si la instrucción requiere un cálculo, la ALU efectúa la operación aritmética o lógica.",
                    p2: "El resultado se registra luego en un registro o en la memoria."
                }
            },
            summary: {
                kicker: "VISIÓN GENERAL",
                title: "El ciclo en resumen",
                fetch: "Recuperación",
                decode: "Análisis",
                execute: "Ejecución",
                caption: "Una vez terminada la ejecución, el procesador vuelve a empezar el ciclo con la siguiente instrucción, salvo que el programa se detenga."
            },
            example: {
                kicker: "PUESTA EN PRÁCTICA",
                title: "Ejemplo: realizar una suma",
                p: "Tomemos un programa que debe sumar los números 5 y 3.",
                step1: {
                    title: "Carga",
                    p: "El procesador recupera la instrucción <code>ADD 11</code> de la memoria y la coloca en el registro de instrucción."
                },
                step2: {
                    title: "Decodificación",
                    p: "La unidad de control comprende que debe sumar el contenido de la dirección de memoria 11 al acumulador."
                },
                step3: {
                    title: "Ejecución",
                    p: "La ALU realiza la suma: 5 + 3 = 8. El resultado se coloca en el acumulador."
                }
            },
            simulator: {
                kicker: "EXPERIMENTACIÓN",
                title: "Observar el ciclo en acción",
                p: "Lanza el programa y observa al procesador realizar cada etapa de su ciclo de instrucción.",
                toolbarTitle: "Procesador pedagógico",
                toolbarP: "Programa de suma: 5 + 3",
                tag: "EDVAC",
                stepLabel: "Etapa actual",
                phaseFetch: "Fetch",
                phaseDecode: "Decode",
                phaseExecute: "Execute",
                pcLabel: "PC",
                pcDesc: "Contador de programa",
                irLabel: "IR",
                irDesc: "Registro de instrucción",
                accLabel: "ACC",
                accDesc: "Acumulador",
                nextButton: "Siguiente etapa",
                autoButton: "Automático",
                pauseButton: "Pausa",
                resetButton: "Reiniciar",
                memoryTitle: "Memoria RAM",
                memoryP: "Puedes modificar los valores cuando el ciclo está detenido.",
                memoryAddress: "Dirección",
                memoryValue: "Contenido",
                memoryCellAria: "Contenido de la celda de memoria",
                halted: "halted",
                fetch: "fetch",
                decode: "decode",
                execute: "execute"
            },
            roles: {
                kicker: "ARQUITECTURA",
                title: "El papel de los componentes",
                memory: { title: "La memoria", p: "Conserva las instrucciones y los datos del programa." },
                pc: { title: "El contador de programa (PC)", p: "Indica la dirección de la siguiente instrucción a recuperar." },
                ir: { title: "El registro de instrucción (IR)", p: "Conserva la instrucción actualmente recuperada." },
                control: { title: "La unidad de control", p: "Decodifica las instrucciones y organiza su ejecución." },
                alu: { title: "La ALU", p: "Efectúa las operaciones aritméticas y lógicas." },
                bus: { title: "Los buses", p: "Permiten la circulación de datos y señales entre los componentes." }
            },
            conclusion: {
                kicker: "PARA RECORDAR",
                title: "Un funcionamiento cíclico",
                p: "El ciclo de instrucción permite al procesador recuperar, comprender y ejecutar las instrucciones de un programa. Estas tres etapas se repiten continuamente para permitir al ordenador realizar las tareas solicitadas."
            },
            footer: "EDVAC · Arquitectura de Von Neumann · Ciclo de instrucción"
        },
        quiz: {
            questionLabel: "Pregunta",
            nextButton: "Siguiente",
            finishedTitle: "¡Cuestionario terminado!",
            scoreLabel: "Tu puntuación:",
            resetButton: "Empezar de nuevo",
            questions: [
                {
                    question: "¿Cuál es el principio fundamental de la arquitectura de Von Neumann?",
                    answers: [
                        "Las instrucciones y los datos se almacenan en la misma memoria.",
                        "Cada componente tiene su propia memoria independiente.",
                        "El procesador no tiene registros.",
                        "Los datos se almacenan solo en el procesador."
                    ],
                    correctAnswer: 0,
                    explanation: "En la arquitectura de Von Neumann, las instrucciones y los datos comparten la misma memoria."
                },
                {
                    question: "¿Qué ordenador está asociado a la puesta en práctica de esta arquitectura?",
                    answers: ["ENIAC", "EDVAC", "Colossus", "Apple I"],
                    correctAnswer: 1,
                    explanation: "El EDVAC es uno de los primeros ordenadores diseñados en torno al principio del programa almacenado."
                },
                {
                    question: "¿Cuál es el papel de la ALU (unidad aritmética y lógica)?",
                    answers: [
                        "Almacenar las instrucciones.",
                        "Controlar los periféricos.",
                        "Efectuar las operaciones aritméticas y lógicas.",
                        "Gestionar únicamente la memoria."
                    ],
                    correctAnswer: 2,
                    explanation: "La ALU realiza en particular sumas, restas y operaciones lógicas."
                },
                {
                    question: "¿Qué registro contiene la dirección de la siguiente instrucción a leer?",
                    answers: ["IR (Instruction Register)", "ACC (Accumulator)", "PC (Program Counter)", "ALU"],
                    correctAnswer: 2,
                    explanation: "El PC contiene la dirección de la siguiente instrucción a recuperar de la memoria."
                },
                {
                    question: "¿Cuál es el papel del registro IR?",
                    answers: [
                        "Conservar la instrucción en curso de procesamiento.",
                        "Almacenar el resultado de cada suma.",
                        "Contener la dirección de la siguiente instrucción.",
                        "Alimentar el procesador."
                    ],
                    correctAnswer: 0,
                    explanation: "El IR conserva la instrucción recuperada de la memoria para que pueda ser decodificada y ejecutada."
                },
                {
                    question: "¿Qué componente coordina el funcionamiento del procesador?",
                    answers: ["La memoria RAM.", "La unidad de control.", "El disco duro.", "La pantalla."],
                    correctAnswer: 1,
                    explanation: "La unidad de control interpreta las instrucciones y coordina las operaciones de los diferentes componentes."
                },
                {
                    question: "¿Cuál es la primera etapa del ciclo de instrucción?",
                    answers: ["Execute", "Decode", "Fetch", "Store"],
                    correctAnswer: 2,
                    explanation: "Fetch consiste en recuperar la instrucción de la memoria, generalmente en la dirección indicada por el PC."
                },
                {
                    question: "¿Qué ocurre durante la etapa Decode?",
                    answers: [
                        "El procesador recupera la instrucción.",
                        "El procesador interpreta la instrucción para determinar la operación a realizar.",
                        "El procesador muestra el resultado en pantalla.",
                        "El procesador borra la memoria."
                    ],
                    correctAnswer: 1,
                    explanation: "Decode permite identificar la operación solicitada y sus posibles operandos."
                },
                {
                    question: "¿Para qué sirve el bus de direcciones?",
                    answers: [
                        "Para transportar los resultados de los cálculos.",
                        "Para transmitir las direcciones de los datos o instrucciones.",
                        "Para alimentar los componentes.",
                        "Para decodificar las instrucciones."
                    ],
                    correctAnswer: 1,
                    explanation: "El bus de direcciones indica la ubicación de memoria a la que el procesador desea acceder."
                },
                {
                    question: "En una arquitectura de Von Neumann, ¿qué comparten las instrucciones y los datos?",
                    answers: [
                        "El mismo registro PC.",
                        "La misma unidad aritmética.",
                        "La misma memoria.",
                        "El mismo bus de direcciones únicamente."
                    ],
                    correctAnswer: 2,
                    explanation: "Las instrucciones y los datos se almacenan en una memoria común, lo que caracteriza esta arquitectura."
                },
                {
                    question: "Cuando un ordenador ha terminado todos sus cálculos, ¿qué merece?",
                    answers: [
                        "Un descanso bien merecido.",
                        "Una pequeña recompensa por sus esfuerzos.",
                        "Un último clic para celebrar su trabajo."
                    ],
                    correct: 2,
                    surprise: true,
                    explanation: "¡El ordenador ha trabajado bien, merece un último clic!"
                }
            ]
        },
        simulator: {
            heading: {
                eyebrow: "ENTORNO DE SIMULACIÓN",
                title: "Simulador VN-8",
                p: "Un procesador pedagógico de 8 bits basado en la arquitectura de Von Neumann."
            },
            cpuStatus: {
                label: "ESTADO DEL PROCESADOR",
                stopped: "CPU state : Stopped",
                running: "CPU state : Running"
            },
            controls: {
                title: "Comandos",
                run: "▶ Run",
                pause: "Ⅱ Pause",
                step: "⇥ Step",
                stop: "■ Stop",
                clearMemory: "Borrar la memoria"
            },
            frequencies: {
                loadingLabel: "Frecuencia de carga",
                cpuLabel: "Frecuencia del procesador",
                bytesPerSec: "byte/s",
                bytesPerSecPlural: "bytes/s",
                instrPerSec: "instrucción/s",
                instrPerSecPlural: "instrucciones/s"
            },
            registers: {
                title: "Registros CPU",
                pcName: "PROGRAM COUNTER",
                pcDesc: "Siguiente dirección",
                irName: "INSTRUCTION REGISTER",
                irDesc: "Instrucción actual",
                accName: "ACCUMULATOR",
                accDesc: "Resultado de las operaciones"
            },
            memory: {
                eyebrow: "MAIN MEMORY",
                title: "Memoria RAM",
                capacity: "256 BYTES",
                description: "Direcciones de 0 a 255 · Cada celda contiene un byte.",
                legendMemory: "Memoria",
                legendActive: "Dirección activa",
                cellAria: "Valor en la dirección"
            },
            program: {
                title: "Editor de programa",
                description: "Escribe o importa tu programa ensamblador.",
                placeholder: "LOADI 5\nSTORE 10\nLOADI 7\nADD 10\nSTORE 11\nHALT",
                importLabel: "↑ Importar un archivo .txt",
                compileButton: "Compilar y cargar →",
                statusWaiting: "Esperando un programa.",
                statusCompiled: "Código compilado sin errores.",
                statusLoaded: "Programa cargado en memoria.",
                statusTooBig: "Programa demasiado grande para la RAM (256 bytes máximo).",
                statusFileImported: "Archivo importado.",
                statusFileError: "Error al leer el archivo.",
                statusWrongExtension: "Por favor selecciona un archivo .txt",
                errorHaltOperand: "HALT no espera operando",
                errorUnknownInstruction: "instrucción desconocida",
                errorInvalidOperand: "operando inválido",
                errorLine: "ERROR line"
            },
            footer: "VN-8 · CPU educativa de 8 bits · Proyecto EDVAC"
        },
        componentsData: {
            alu: {
                name: "Unidad aritmética y lógica (ALU)",
                description: "Efectúa operaciones aritméticas (suma, resta...) y lógicas (AND, OR, NOT...).",
                role: "Realiza los cálculos y comparaciones necesarios para la ejecución de las instrucciones."
            },
            "control-unit": {
                name: "Unidad de control",
                description: "Dirige y coordina el funcionamiento del procesador.",
                role: "Decodifica las instrucciones y envía señales de control a los otros componentes."
            },
            acc: {
                name: "Acumulador (ACC)",
                description: "Registro interno del procesador utilizado para almacenar temporalmente los resultados de las operaciones.",
                role: "Conserva en particular los resultados producidos por la ALU."
            },
            pc: {
                name: "Contador de programa (PC)",
                description: "Registro que contiene la dirección de la siguiente instrucción a leer en memoria.",
                role: "Permite al procesador seguir el orden de ejecución del programa."
            },
            ir: {
                name: "Registro de instrucción (IR)",
                description: "Registro que contiene la instrucción actualmente en curso de procesamiento.",
                role: "Conserva la instrucción recuperada de la memoria durante su decodificación y ejecución."
            },
            memory: {
                name: "Memoria central",
                description: "Contiene las instrucciones de los programas así como los datos utilizados.",
                role: "Permite al procesador leer y escribir información."
            },
            "data-bus": {
                name: "Bus de datos",
                description: "Conjunto de líneas que permiten transportar los datos entre los componentes.",
                role: "Transporta los valores intercambiados entre el procesador, la memoria y los periféricos."
            },
            "address-bus": {
                name: "Bus de direcciones",
                description: "Conjunto de líneas que permiten transmitir las direcciones de las celdas de memoria o de los periféricos.",
                role: "Indica dónde deben leerse o escribirse los datos."
            },
            "control-bus": {
                name: "Bus de control",
                description: "Conjunto de líneas que transportan las señales de control y sincronización.",
                role: "Permite en particular señalar una lectura o escritura en memoria."
            },
            "input-output": {
                name: "Entradas / salidas",
                description: "Conjunto de dispositivos que permiten al ordenador comunicarse con el exterior.",
                role: "Las entradas transmiten información al ordenador; las salidas restituyen los resultados."
            },
            motherboard: {
                name: "Placa base",
                description: "Circuito impreso principal del ordenador en el que están conectados los diferentes componentes.",
                role: "Asegura las conexiones e intercambios de datos entre los componentes hardware."
            },
            cpu: {
                name: "Procesador (CPU)",
                description: "Componente que ejecuta las instrucciones de los programas y efectúa los procesamientos.",
                role: "Interpreta y ejecuta las instrucciones coordinando las operaciones del ordenador."
            },
            ram: {
                name: "Memoria RAM",
                description: "Memoria rápida y volátil que conserva temporalmente los programas y datos en uso.",
                role: "Proporciona rápidamente al procesador los datos e instrucciones necesarios para el procesamiento."
            },
            storage: {
                name: "Almacenamiento (SSD / HDD)",
                description: "Dispositivo que permite conservar de forma duradera los archivos, los programas y el sistema operativo.",
                role: "Guarda los datos incluso cuando el ordenador está apagado."
            },
            gpu: {
                name: "Tarjeta gráfica (GPU)",
                description: "Componente especializado en el procesamiento de datos gráficos y cálculos paralelos.",
                role: "Produce las imágenes destinadas a mostrarse en la pantalla."
            },
            psu: {
                name: "Fuente de alimentación",
                description: "Componente que transforma la corriente eléctrica de la red en tensiones adaptadas a los componentes del ordenador.",
                role: "Proporciona la energía eléctrica necesaria para el funcionamiento de la máquina."
            },
            cooling: {
                name: "Sistema de refrigeración",
                description: "Conjunto de dispositivos que permiten evacuar el calor producido por los componentes.",
                role: "Mantiene los componentes a una temperatura de funcionamiento adecuada."
            },
            "optical-drive": {
                name: "Unidad óptica",
                description: "Periférico capaz de leer y a veces grabar discos ópticos como CD, DVD y Blu-ray.",
                role: "Permite acceder a los datos almacenados en soportes ópticos."
            },
            "expansion-card": {
                name: "Tarjeta de expansión",
                description: "Tarjeta electrónica añadida a la placa base para aportar nuevas funcionalidades al ordenador.",
                role: "Permite en particular añadir capacidades de red, audio o gráficas."
            },
            monitor: {
                name: "Pantalla",
                description: "Periférico de salida que muestra la información visual producida por el ordenador.",
                role: "Permite al usuario visualizar los resultados de los procesamientos."
            },
            keyboard: {
                name: "Teclado",
                description: "Periférico de entrada compuesto por teclas que permiten introducir texto y comandos.",
                role: "Transmite las entradas del usuario al ordenador."
            },
            mouse: {
                name: "Ratón",
                description: "Periférico de puntero que permite desplazar un cursor y realizar acciones en la pantalla.",
                role: "Transmite los movimientos y clics del usuario al ordenador."
            }
        },
        errors: {
            unknownComponent: "Componente desconocido",
            infoPanelNotFound: "Panel de información no encontrado",
            titleDescRoleNotFound: "Título, descripción o rol no encontrado",
            instructionNotString: "La instrucción debe ser una cadena de caracteres.",
            instructionInvalid: "Instrucción decodificada inválida. Debe contener dos términos: la operación y el operando.",
            invalidOperand: "Operando inválido",
            memoryNotInteger: "El dato en memoria no es un número entero válido.",
            unknownOperation: "Operación desconocida",
            memoryDisplayNotFound: "Área de visualización de memoria no encontrada.",
            operandNotValid: "El operando no es válido",
            instructionNotValid: "La instrucción no es válida",
            memoryAddressNotValid: "La dirección de memoria no es un número entero válido.",
            addressNotValid: "La dirección no es un número entero válido."
        }
    },

    /* =========================================================
       РУССКИЙ
       ========================================================= */
    ru: {
        navigation: {
            title: "EDVAC — Архитектура фон Неймана",
            home: "Главная",
            components: "Компоненты",
            cycle: "Цикл выполнения команды",
            quiz: "Викторина",
            simulator: "Симулятор"
        },
        common: {
            themeToggleAria: "Переключить тему",
            languageAria: "Язык",
            pageNotFound: "Страница не обнаружена"
        },
        index: {
            hero: {
                discoverComputing: "Открыть для себя информатику",
                understand: "Понимание архитектуры фон Неймана",
                how: "Как компьютер выполняет программу? Откройте для себя основные принципы его работы: процессор, память, обмен информацией и цикл выполнения команд.",
                discoverComponents: "Открыть компоненты",
                explore: "Исследовать сайт"
            },
            explorer: {
                functioning: "Принцип работы кратко",
                essential: "Основные элементы",
                architecture: "В этой архитектуре команды и данные хранятся в памяти. Процессор извлекает команды, интерпретирует их и затем выполняет.",
                processor: "01 · Процессор",
                interprets: "Он интерпретирует и выполняет команды.",
                memory: "02 · Память",
                keeps: "Она хранит программы и данные.",
                entries: "03 · Ввод / вывод",
                allow: "Они позволяют общаться с внешним миром."
            },
            discovery: {
                kicker: "Путь познания",
                explore: "Исследуйте различные разделы",
                section: "Каждый раздел представляет одну из сторон работы компьютера. Нажмите на карточку, чтобы перейти на соответствующую страницу.",
                components: "Компоненты",
                discover: "Открыть роль элементов компьютера.",
                cycle: "Цикл выполнения команды",
                understand: "Понять этапы выполнения команды.",
                material: "Аппаратное обеспечение",
                observe: "Наблюдать физическую организацию компьютера.",
                quiz: "Викторина",
                test: "Проверьте свои знания в интерактивной форме."
            },
            info: {
                remember: "Запомнить",
                architecture: "Архитектура, основанная на сотрудничестве",
                processor: "Процессор, память и периферийные устройства имеют разные роли, но работают вместе. Шины обеспечивают циркуляцию данных, адресов и управляющих сигналов между компонентами."
            }
        },
        composants: {
            intro: {
                title: "Компоненты компьютера",
                p1: "Компьютер состоит из нескольких компонентов, которые работают вместе для выполнения программ и обработки информации.",
                p2: "В архитектуре фон Неймана процессор, память и устройства ввода-вывода общаются через различные шины.",
                p3: "Нажмите на компонент, чтобы узнать его принцип работы."
            },
            sections: {
                cpu: {
                    title: "1. Процессор и его компоненты",
                    p: "Процессор (CPU) выполняет команды программ. Он содержит несколько элементов, обеспечивающих обработку информации."
                },
                memory: {
                    title: "2. Память и шины",
                    p: "Память хранит команды и данные. Шины позволяют различным компонентам общаться друг с другом."
                },
                hardware: {
                    title: "3. Аппаратные компоненты",
                    p: "Компьютер также имеет физические компоненты, обеспечивающие его работу."
                },
                io: {
                    title: "4. Устройства ввода и вывода",
                    p: "Периферийные устройства позволяют пользователю общаться с компьютером."
                }
            },
            infoPanel: {
                title: "Информация о компоненте",
                subtitle: "Узнайте о компонентах",
                defaultDesc: "Выберите компонент выше, чтобы узнать его принцип работы."
            }
        },
        cycle: {
            hero: {
                kicker: "ПОНИМАНИЕ ПРОЦЕССОРА",
                title: "Цикл выполнения команды",
                p: "Как компьютер выполняет команды программы? Для работы процессор непрерывно повторяет цикл из трёх этапов: выборка, декодирование и выполнение.",
                link: "Открыть интерактивный цикл"
            },
            steps: {
                kicker: "ПРИНЦИП РАБОТЫ",
                title: "Три этапа цикла",
                p: "Каждая команда последовательно проходит эти три фазы.",
                fetch: {
                    title: "Выборка",
                    sub: "Fetch",
                    p1: "Процессор извлекает команду из оперативной памяти. Счётчик команд (PC) указывает адрес, по которому находится эта команда.",
                    p2: "Команда помещается в регистр команд (IR), затем счётчик команд увеличивается для подготовки следующей выборки."
                },
                decode: {
                    title: "Декодирование",
                    sub: "Decode",
                    p1: "Блок управления анализирует извлечённую команду, чтобы определить выполняемую операцию.",
                    p2: "Он определяет необходимые данные и компоненты, которые должны участвовать, например АЛУ или регистры."
                },
                execute: {
                    title: "Выполнение",
                    sub: "Execute",
                    p1: "Процессор выполняет запрошенную операцию. Если команда требует вычисления, АЛУ выполняет арифметическую или логическую операцию.",
                    p2: "Результат затем записывается в регистр или в память."
                }
            },
            summary: {
                kicker: "ОБЗОР",
                title: "Цикл в кратком изложении",
                fetch: "Выборка",
                decode: "Анализ",
                execute: "Выполнение",
                caption: "После завершения выполнения процессор снова начинает цикл со следующей командой, если программа не остановлена."
            },
            example: {
                kicker: "ПРАКТИЧЕСКИЙ ПРИМЕР",
                title: "Пример: выполнение сложения",
                p: "Возьмём программу, которая должна сложить числа 5 и 3.",
                step1: {
                    title: "Выборка",
                    p: "Процессор извлекает команду <code>ADD 11</code> из памяти и помещает её в регистр команд."
                },
                step2: {
                    title: "Декодирование",
                    p: "Блок управления понимает, что нужно прибавить содержимое адреса памяти 11 к аккумулятору."
                },
                step3: {
                    title: "Выполнение",
                    p: "АЛУ выполняет сложение: 5 + 3 = 8. Результат помещается в аккумулятор."
                }
            },
            simulator: {
                kicker: "ЭКСПЕРИМЕНТ",
                title: "Наблюдение за циклом в действии",
                p: "Запустите программу и наблюдайте, как процессор выполняет каждый этап своего цикла.",
                toolbarTitle: "Учебный процессор",
                toolbarP: "Программа сложения: 5 + 3",
                tag: "EDVAC",
                stepLabel: "Текущий этап",
                phaseFetch: "Fetch",
                phaseDecode: "Decode",
                phaseExecute: "Execute",
                pcLabel: "PC",
                pcDesc: "Счётчик команд",
                irLabel: "IR",
                irDesc: "Регистр команд",
                accLabel: "ACC",
                accDesc: "Аккумулятор",
                nextButton: "Следующий этап",
                autoButton: "Автоматически",
                pauseButton: "Пауза",
                resetButton: "Сбросить",
                memoryTitle: "Оперативная память",
                memoryP: "Вы можете изменять значения, когда цикл остановлен.",
                memoryAddress: "Адрес",
                memoryValue: "Содержимое",
                memoryCellAria: "Содержимое ячейки памяти",
                halted: "halted",
                fetch: "fetch",
                decode: "decode",
                execute: "execute"
            },
            roles: {
                kicker: "АРХИТЕКТУРА",
                title: "Роль компонентов",
                memory: { title: "Память", p: "Хранит команды и данные программы." },
                pc: { title: "Счётчик команд (PC)", p: "Указывает адрес следующей команды для выборки." },
                ir: { title: "Регистр команд (IR)", p: "Хранит текущую выбранную команду." },
                control: { title: "Блок управления", p: "Декодирует команды и организует их выполнение." },
                alu: { title: "АЛУ", p: "Выполняет арифметические и логические операции." },
                bus: { title: "Шины", p: "Обеспечивают циркуляцию данных и сигналов между компонентами." }
            },
            conclusion: {
                kicker: "ЗАПОМНИТЬ",
                title: "Циклический принцип работы",
                p: "Цикл выполнения команды позволяет процессору извлекать, понимать и выполнять команды программы. Эти три этапа непрерывно повторяются, чтобы компьютер мог выполнять поставленные задачи."
            },
            footer: "EDVAC · Архитектура фон Неймана · Цикл выполнения команды"
        },
        quiz: {
            questionLabel: "Вопрос",
            nextButton: "Далее",
            finishedTitle: "Викторина завершена!",
            scoreLabel: "Ваш результат:",
            resetButton: "Начать заново",
            questions: [
                {
                    question: "Каков фундаментальный принцип архитектуры фон Неймана?",
                    answers: [
                        "Команды и данные хранятся в одной и той же памяти.",
                        "Каждый компонент имеет собственную независимую память.",
                        "Процессор не имеет регистров.",
                        "Данные хранятся только в процессоре."
                    ],
                    correctAnswer: 0,
                    explanation: "В архитектуре фон Неймана команды и данные разделяют одну и ту же память."
                },
                {
                    question: "Какой компьютер связан с реализацией этой архитектуры?",
                    answers: ["ENIAC", "EDVAC", "Colossus", "Apple I"],
                    correctAnswer: 1,
                    explanation: "EDVAC — один из первых компьютеров, разработанных на основе принципа хранимой программы."
                },
                {
                    question: "Какова роль АЛУ (арифметико-логического устройства)?",
                    answers: [
                        "Хранить команды.",
                        "Управлять периферийными устройствами.",
                        "Выполнять арифметические и логические операции.",
                        "Управлять только памятью."
                    ],
                    correctAnswer: 2,
                    explanation: "АЛУ выполняет в частности сложение, вычитание и логические операции."
                },
                {
                    question: "Какой регистр содержит адрес следующей команды для чтения?",
                    answers: ["IR (Instruction Register)", "ACC (Accumulator)", "PC (Program Counter)", "ALU"],
                    correctAnswer: 2,
                    explanation: "PC содержит адрес следующей команды для выборки из памяти."
                },
                {
                    question: "Какова роль регистра IR?",
                    answers: [
                        "Хранить команду, находящуюся в обработке.",
                        "Хранить результат каждого сложения.",
                        "Содержать адрес следующей команды.",
                        "Питать процессор."
                    ],
                    correctAnswer: 0,
                    explanation: "IR хранит команду, извлечённую из памяти, чтобы её можно было декодировать и выполнить."
                },
                {
                    question: "Какой компонент координирует работу процессора?",
                    answers: ["Оперативная память.", "Блок управления.", "Жёсткий диск.", "Экран."],
                    correctAnswer: 1,
                    explanation: "Блок управления интерпретирует команды и координирует операции различных компонентов."
                },
                {
                    question: "Каков первый этап цикла выполнения команды?",
                    answers: ["Execute", "Decode", "Fetch", "Store"],
                    correctAnswer: 2,
                    explanation: "Fetch заключается в извлечении команды из памяти, как правило, по адресу, указанному в PC."
                },
                {
                    question: "Что происходит на этапе Decode?",
                    answers: [
                        "Процессор извлекает команду.",
                        "Процессор интерпретирует команду, чтобы определить выполняемую операцию.",
                        "Процессор выводит результат на экран.",
                        "Процессор очищает память."
                    ],
                    correctAnswer: 1,
                    explanation: "Decode позволяет определить запрошенную операцию и её возможные операнды."
                },
                {
                    question: "Для чего используется шина адреса?",
                    answers: [
                        "Для передачи результатов вычислений.",
                        "Для передачи адресов данных или команд.",
                        "Для питания компонентов.",
                        "Для декодирования команд."
                    ],
                    correctAnswer: 1,
                    explanation: "Шина адреса указывает ячейку памяти, к которой процессор хочет получить доступ."
                },
                {
                    question: "В архитектуре фон Неймана что разделяют команды и данные?",
                    answers: [
                        "Один и тот же регистр PC.",
                        "Одно и то же арифметическое устройство.",
                        "Одну и ту же память.",
                        "Только одну и ту же шину адреса."
                    ],
                    correctAnswer: 2,
                    explanation: "Команды и данные хранятся в общей памяти, что и характеризует эту архитектуру."
                },
                {
                    question: "Что заслуживает компьютер, когда завершил все свои вычисления?",
                    answers: [
                        "Заслуженный отдых.",
                        "Небольшую награду за свои усилия.",
                        "Последний щелчок, чтобы отпраздновать свою работу."
                    ],
                    correct: 2,
                    surprise: true,
                    explanation: "Компьютер хорошо потрудился, он заслуживает последнего щелчка!"
                }
            ]
        },
        simulator: {
            heading: {
                eyebrow: "СРЕДА МОДЕЛИРОВАНИЯ",
                title: "Симулятор VN-8",
                p: "Учебный 8-битный процессор на основе архитектуры фон Неймана."
            },
            cpuStatus: {
                label: "СОСТОЯНИЕ ПРОЦЕССОРА",
                stopped: "CPU state : Stopped",
                running: "CPU state : Running"
            },
            controls: {
                title: "Управление",
                run: "▶ Run",
                pause: "Ⅱ Pause",
                step: "⇥ Step",
                stop: "■ Stop",
                clearMemory: "Очистить память"
            },
            frequencies: {
                loadingLabel: "Частота загрузки",
                cpuLabel: "Частота процессора",
                bytesPerSec: "байт/с",
                bytesPerSecPlural: "байт/с",
                instrPerSec: "команда/с",
                instrPerSecPlural: "команд/с"
            },
            registers: {
                title: "Регистры CPU",
                pcName: "PROGRAM COUNTER",
                pcDesc: "Следующий адрес",
                irName: "INSTRUCTION REGISTER",
                irDesc: "Текущая команда",
                accName: "ACCUMULATOR",
                accDesc: "Результат операций"
            },
            memory: {
                eyebrow: "MAIN MEMORY",
                title: "Оперативная память — RAM",
                capacity: "256 BYTES",
                description: "Адреса от 0 до 255 · Каждая ячейка содержит один байт.",
                legendMemory: "Память",
                legendActive: "Активный адрес",
                cellAria: "Значение по адресу"
            },
            program: {
                title: "Редактор программ",
                description: "Напишите или импортируйте вашу ассемблерную программу.",
                placeholder: "LOADI 5\nSTORE 10\nLOADI 7\nADD 10\nSTORE 11\nHALT",
                importLabel: "↑ Импортировать файл .txt",
                compileButton: "Компилировать и загрузить →",
                statusWaiting: "Ожидание программы.",
                statusCompiled: "Код скомпилирован без ошибок.",
                statusLoaded: "Программа загружена в память.",
                statusTooBig: "Программа слишком велика для RAM (максимум 256 байт).",
                statusFileImported: "Файл импортирован.",
                statusFileError: "Ошибка при чтении файла.",
                statusWrongExtension: "Пожалуйста, выберите файл .txt",
                errorHaltOperand: "HALT не ожидает операнда",
                errorUnknownInstruction: "неизвестная команда",
                errorInvalidOperand: "недопустимый операнд",
                errorLine: "ERROR line"
            },
            footer: "VN-8 · 8-битный учебный процессор · Проект EDVAC"
        },
        componentsData: {
            alu: {
                name: "Арифметико-логическое устройство (АЛУ)",
                description: "Выполняет арифметические операции (сложение, вычитание...) и логические операции (И, ИЛИ, НЕ...).",
                role: "Оно выполняет вычисления и сравнения, необходимые для выполнения команд."
            },
            "control-unit": {
                name: "Блок управления",
                description: "Он направляет и координирует работу процессора.",
                role: "Он декодирует команды и отправляет управляющие сигналы другим компонентам."
            },
            acc: {
                name: "Аккумулятор (ACC)",
                description: "Внутренний регистр процессора, используемый для временного хранения результатов операций.",
                role: "Он хранит в частности результаты, производимые АЛУ."
            },
            pc: {
                name: "Счётчик команд (PC)",
                description: "Регистр, содержащий адрес следующей команды для чтения из памяти.",
                role: "Он позволяет процессору следовать порядку выполнения программы."
            },
            ir: {
                name: "Регистр команд (IR)",
                description: "Регистр, который содержит команду, находящуюся в текущей обработке.",
                role: "Он хранит команду, извлечённую из памяти, во время её декодирования и выполнения."
            },
            memory: {
                name: "Основная память",
                description: "Она содержит команды программ, а также используемые данные.",
                role: "Она позволяет процессору читать и записывать информацию."
            },
            "data-bus": {
                name: "Шина данных",
                description: "Набор линий, позволяющих передавать данные между компонентами.",
                role: "Она передаёт значения, которыми обмениваются процессор, память и периферийные устройства."
            },
            "address-bus": {
                name: "Шина адреса",
                description: "Набор линий, позволяющих передавать адреса ячеек памяти или периферийных устройств.",
                role: "Она указывает, где должны быть прочитаны или записаны данные."
            },
            "control-bus": {
                name: "Шина управления",
                description: "Набор линий, передающих управляющие сигналы и сигналы синхронизации.",
                role: "Она позволяет в частности сигнализировать о чтении или записи в память."
            },
            "input-output": {
                name: "Ввод / вывод",
                description: "Совокупность устройств, позволяющих компьютеру общаться с внешним миром.",
                role: "Устройства ввода передают информацию компьютеру; устройства вывода возвращают результаты."
            },
            motherboard: {
                name: "Материнская плата",
                description: "Основная печатная плата компьютера, к которой подключены различные компоненты.",
                role: "Она обеспечивает соединения и обмен данными между аппаратными компонентами."
            },
            cpu: {
                name: "Процессор (CPU)",
                description: "Компонент, который выполняет команды программ и осуществляет обработку.",
                role: "Он интерпретирует и выполняет команды, координируя операции компьютера."
            },
            ram: {
                name: "Оперативная память (RAM)",
                description: "Быстрая и энергозависимая память, которая временно хранит используемые программы и данные.",
                role: "Она быстро предоставляет процессору данные и команды, необходимые для обработки."
            },
            storage: {
                name: "Хранилище (SSD / HDD)",
                description: "Устройство, позволяющее долговременно хранить файлы, программы и операционную систему.",
                role: "Оно сохраняет данные даже при выключенном компьютере."
            },
            gpu: {
                name: "Видеокарта (GPU)",
                description: "Компонент, специализирующийся на обработке графических данных и параллельных вычислениях.",
                role: "Она создаёт изображения, отображаемые на экране."
            },
            psu: {
                name: "Блок питания",
                description: "Компонент, преобразующий электрический ток из сети в напряжения, подходящие для компонентов компьютера.",
                role: "Он обеспечивает электрическую энергию, необходимую для работы машины."
            },
            cooling: {
                name: "Система охлаждения",
                description: "Совокупность устройств, позволяющих отводить тепло, выделяемое компонентами.",
                role: "Она поддерживает компоненты при подходящей рабочей температуре."
            },
            "optical-drive": {
                name: "Оптический привод",
                description: "Периферийное устройство, способное читать и иногда записывать оптические диски, такие как CD, DVD и Blu-ray.",
                role: "Он позволяет получать доступ к данным, хранящимся на оптических носителях."
            },
            "expansion-card": {
                name: "Плата расширения",
                description: "Электронная плата, добавляемая к материнской плате для предоставления компьютеру новых функций.",
                role: "Она позволяет в частности добавлять сетевые, звуковые или графические возможности."
            },
            monitor: {
                name: "Монитор",
                description: "Устройство вывода, отображающее визуальную информацию, создаваемую компьютером.",
                role: "Он позволяет пользователю визуализировать результаты обработки."
            },
            keyboard: {
                name: "Клавиатура",
                description: "Устройство ввода, состоящее из клавиш, позволяющих вводить текст и команды.",
                role: "Она передаёт ввод пользователя компьютеру."
            },
            mouse: {
                name: "Мышь",
                description: "Указательное устройство, позволяющее перемещать курсор и выполнять действия на экране.",
                role: "Она передаёт движения и щелчки пользователя компьютеру."
            }
        },
        errors: {
            unknownComponent: "Неизвестный компонент",
            infoPanelNotFound: "Информационная панель не найдена",
            titleDescRoleNotFound: "Заголовок, описание или роль не найдены",
            instructionNotString: "Команда должна быть строкой символов.",
            instructionInvalid: "Декодированная команда недопустима. Она должна содержать два элемента: операцию и операнд.",
            invalidOperand: "Недопустимый операнд",
            memoryNotInteger: "Данные в памяти не являются допустимым целым числом.",
            unknownOperation: "Неизвестная операция",
            memoryDisplayNotFound: "Область отображения памяти не найдена.",
            operandNotValid: "Операнд недопустим",
            instructionNotValid: "Команда недопустима",
            memoryAddressNotValid: "Адрес памяти не является допустимым целым числом.",
            addressNotValid: "Адрес не является допустимым целым числом."
        }
    }
};