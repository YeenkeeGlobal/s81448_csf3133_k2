
/* Questions Array */
const questions = [
    {
        question: "What is HTML used for?",
        options: [
            "Creating website structure",
            "Styling website",
            "Managing database",
            "Editing images"
        ],
        answer: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag is used to create a paragraph?",
        options: [
            "<h1>",
            "<div>",
            "<p>",
            "<br>"
        ],
        answer: 2
    },
    {
        question: "Which property changes text color in CSS?",
        options: [
            "font-size",
            "background",
            "text-style",
            "color"
        ],
        answer: 3
    },
    {
        question: "Which language makes a website interactive?",
        options: [
            "JavaScript",
            "HTML",
            "CSS",
            "SQL"
        ],
        answer: 0
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag is used to insert an image?",
        options: [
            "<picture>",
            "<image>",
            "<img>",
            "<src>"
        ],
        answer: 2
    },
    {
        question: "Which JavaScript keyword declares a variable?",
        options: [
            "style",
            "html",
            "function",
            "let"
        ],
        answer: 3
    },
    {
        question: "Which CSS property changes the background color?",
        options: [
            "background-color",
            "font-color",
            "text-color",
            "background-text"
        ],
        answer: 0
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    }
];

/* Variables */
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;
let quizQuestions = [];

/* HTML Elements */
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("answer-options");
const timerElement = document.getElementById("timer");
const feedbackElement = document.getElementById("feedback");

const nextButton = document.getElementById("next-btn");
const startButton = document.getElementById("start-btn");

const questionNumber = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");

const quizContainer = document.querySelector(".quiz-container");
const resultContainer = document.getElementById("result-container");

/* Shuffle Questions */
function shuffleQuestions() {

    quizQuestions = [...questions];

    for (let i = quizQuestions.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [quizQuestions[i], quizQuestions[j]] =
        [quizQuestions[j], quizQuestions[i]];
    }
}

/* Start Quiz */
function startQuiz() {

    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;

    shuffleQuestions();

    resultContainer.style.display = "none";
    quizContainer.style.display = "block";

    startButton.style.display = "none";

    displayQuestion();
}

/* Display Question */
function displayQuestion() {

    clearInterval(timerInterval);

    answered = false;

    feedbackElement.textContent = "";
    feedbackElement.className = "";

    nextButton.disabled = true;
    nextButton.style.display = "block";

    optionsElement.innerHTML = "";

    const current = quizQuestions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${quizQuestions.length}`;

    progressBar.style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);

    });

    startTimer();
}

/* Start Timer */
function startTimer() {

    timeLeft = 15;

    timerElement.textContent = `Time: ${timeLeft}s`;

    timerInterval = setInterval(function() {

        timeLeft--;

        timerElement.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            checkAnswer(null);
        }

    }, 1000);
}

/* Check Answer */
function checkAnswer(selectedAnswer) {

    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    const correctAnswer =
        quizQuestions[currentQuestion].answer;

    const buttons =
        optionsElement.querySelectorAll(".option-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctAnswer) {

            button.classList.add("correct");

        }

        if (index === selectedAnswer &&
            selectedAnswer !== correctAnswer) {

            button.classList.add("wrong");

        }

    });

    if (selectedAnswer === correctAnswer) {

        score++;

        feedbackElement.textContent = "Correct! Well done.";

        feedbackElement.className = "correct-text";

    } else if (selectedAnswer === null) {

        feedbackElement.textContent =
            "Time's up! The correct answer is highlighted.";

        feedbackElement.className = "wrong-text";

    } else {

        feedbackElement.textContent =
            "Incorrect! Try your best next time.";

        feedbackElement.className = "wrong-text";

    }

    nextButton.disabled = false;

    nextButton.textContent =
        currentQuestion === quizQuestions.length - 1
        ? "Finish Quiz"
        : "Next Question";
}

/* Next Question */
function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        displayQuestion();

    } else {

        showResult();

    }
}

/* Show Final Result */
function showResult() {

    clearInterval(timerInterval);

    quizContainer.style.display = "none";

    resultContainer.style.display = "block";

    document.getElementById("final-score").textContent =
        `${score} / ${quizQuestions.length}`;

    const percentage = (score / quizQuestions.length) * 100;

    let message = "";

    if (percentage >= 80) {

        message = "Excellent! You have great knowledge!";

    } else if (percentage >= 50) {

        message = "Good job! Keep improving!";

    } else {

        message = "Keep practicing. You can do better!";

    }

    document.getElementById("result-message").textContent =
        message;

    progressBar.style.width = "100%";
}

/* Button Events */
startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

/* Initial Page Setup */
quizContainer.style.display = "block";
resultContainer.style.display = "none";
nextButton.style.display = "none";
