// Je regroupe toutes les questions du quiz avec leurs réponses et leurs explications
const QUESTIONS = [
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
        answers: [
            "IR (Instruction Register)",
            "ACC (Accumulator)",
            "PC (Program Counter)",
            "UAL"
        ],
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
        answers: [
            "La mémoire vive.",
            "L'unité de contrôle.",
            "Le disque dur.",
            "L'écran."
        ],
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

    // J'ajoute une dernière question spéciale au quiz
    {
        question: "Une fois qu'un ordinateur a terminé tous ses calculs, que mérite-t-il ?",
        answers: [
            "Une pause bien méritée.",
            "Une petite récompense pour ses efforts.",
            "Un dernier clic pour célébrer son travail."
        ],
        correct: 2,
        surprise: true
    }
];

// Je stocke la position de la question actuelle et le score du joueur
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

// Je récupère les différents éléments HTML utilisés par le quiz
const questionNumberDisplay = document.getElementById("question-number");
const questionDisplay = document.getElementById("question");
const answersDisplay = document.getElementById("answers");
const feedbackDisplay = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const resultDisplay = document.getElementById("result");
const scoreDisplay = document.getElementById("score-display");
const resetButton = document.getElementById("reset-button");

/**
 * J'affiche la question actuelle et ses différentes réponses.
 * Je réinitialise également les éléments liés à la question précédente.
 */
function displayQuestion() {
    let currentQuestion = QUESTIONS[currentQuestionIndex];

    // Je réinitialise le retour et l'état de la réponse
    feedbackDisplay.textContent = "";
    hasAnswered = false;

    // J'affiche la question et son numéro
    questionDisplay.textContent = currentQuestion.question;
    questionNumberDisplay.textContent = currentQuestionIndex + 1;

    // Je vide les anciennes réponses avant d'afficher les nouvelles
    answersDisplay.innerHTML = "";

    // Je crée un bouton pour chaque réponse possible
    currentQuestion.answers.forEach((answer, index) => {
        const answerButton = document.createElement("button");
        answerButton.textContent = answer;
        answerButton.classList.add("answer");

        // Je vérifie la réponse lorsque l'utilisateur clique sur le bouton
        answerButton.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersDisplay.appendChild(answerButton);
    });
}

/**
 * Je vérifie la réponse choisie par l'utilisateur.
 * Je mets à jour le score et j'affiche les corrections.
 */
function checkAnswer(userIndex) {
    let currentQuestion = QUESTIONS[currentQuestionIndex];

    // J'empêche l'utilisateur de répondre plusieurs fois à la même question
    if (hasAnswered) {
        return;
    }

    // Je vérifie si la question spéciale a été sélectionnée avec la bonne réponse
    if (currentQuestion?.surprise && userIndex === 2) {
        const video = document.createElement("video");

        video.src = "assets/video/surprise.mp4";
        video.controls = true;
        video.autoplay = true;
        video.style.width = "100%";

        // J'ajoute l'élément vidéo à la page
        document.body.appendChild(video);

        // Je fais défiler la page jusqu'à la vidéo une fois ses dimensions connues
        video.addEventListener("loadedmetadata", () => {
            video.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }

    // J'ajoute un point si la réponse choisie est correcte
    if (currentQuestion.correctAnswer === userIndex) {
        score += 1;
    }

    hasAnswered = true;

    // J'affiche l'explication de la question
    feedbackDisplay.textContent = currentQuestion.explanation;

    // Je colore les réponses pour montrer lesquelles sont correctes ou incorrectes
    currentQuestion.answers.forEach((answer, index) => {
        if (index === currentQuestion.correctAnswer) {
            answersDisplay.children[index].classList.add("correct-answer");
        }
        else if (index === userIndex) {
            answersDisplay.children[index].classList.add("wrong-answer");
        }
    });
}

// Je passe à la question suivante lorsque l'utilisateur a déjà répondu
nextButton.addEventListener("click", () => {
    if (hasAnswered) {

        // Je vérifie si toutes les questions ont été parcourues
        if (currentQuestionIndex === QUESTIONS.length - 1) {
            displayResult();
        }
        else {
            currentQuestionIndex += 1;
            displayQuestion();
        }
    }
});

/**
 * J'affiche l'écran final du quiz avec le score obtenu.
 */
function displayResult() {
    document.getElementById("quiz-container").hidden = true;
    resultDisplay.hidden = false;

    // J'affiche le score sous la forme points obtenus / points possibles
    scoreDisplay.textContent = `${score}/${QUESTIONS.length}`;
}

// Je lance l'affichage de la première question
displayQuestion();

/**
 * Je réinitialise le quiz pour permettre à l'utilisateur de recommencer.
 */
function reset() {
    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    // Je réaffiche le quiz et je masque les résultats précédents
    document.getElementById("quiz-container").hidden = false;
    resultDisplay.hidden = true;
}

// Je relance le quiz lorsque l'utilisateur clique sur le bouton recommencer
resetButton.addEventListener("click", () => {
    reset();
    displayQuestion();
});