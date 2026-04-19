const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const questions = [
    {
    
        question: "What is the capital of France?",
        options: ["A. Paris", "B. Nairobi", "C. Berlin", "D. Rome"],
        answer: "A"
    },
    {
        question: "Which language runs in the browser?",
        options: ["A. Python", "B. Java", "C. JavaScript", "D. C++"],
        answer: "C"
    },
    {
        question: "What does HTML stand for?",
        options: ["A. Hyper Trainer Marking Language", "B. Hyper Text Markup Language", "C. High Text Machine Language", "D. None"],
        answer: "B"
    }
];

let score = 0;
let currentIndex = 0;

function askQuestion() {

    if (currentIndex >= questions.length) {
        console.log("Game Over!");
        console.log("Your score is " + score + "/" + questions.length);
        rl.close();
        return;
    }

    let q = questions[currentIndex];

    console.log(" ");
    console.log("Q" + (currentIndex + 1) + ": " + q.question);

    for (let i = 0; i < q.options.length; i++) {
        console.log(q.options[i]);
    }

    let timer = setTimeout(function () {
        console.log("Time is up!");
        currentIndex = currentIndex + 1;
        askQuestion();
    }, 10000);

    rl.question("Enter answer (A/B/C/D): ", function (answer) {

        clearTimeout(timer);

        if (answer.toUpperCase() == q.answer) {
            console.log("Correct!");
            score = score + 1;
        } else {
            console.log("Wrong! Correct answer is " + q.answer);
        }

        currentIndex = currentIndex + 1;
        askQuestion();
    });
}

function startGame() {
    console.log("Welcome to Trivia Game!");
    console.log("You have 10 seconds per question.");
    askQuestion();
}

startGame();