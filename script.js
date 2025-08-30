const questions = [
    {
        category: "JavaScript Basics",
        question: "Which of the following is NOT a valid JavaScript data type?",
        choices: ["Number", "Boolean", "Character"],
        answer: "Character",
    },
    {
        category: "HTML",
        question: "Which HTML tag is used to create a hyperlink?",
        choices: ["a", "link", "href"],
        answer: "a",
    },
    {
        category: "CSS",
        question: "Which CSS property is used to change the text color of an element?",
        choices: ["Font-color", "Color", "Text-style"],
        answer: "Color",
    },
    {
        category: "General Knowledge",
        question: "Which planet is known as the Red Planet?",
        choices: ["Venus", "Jupiter", "Mars"],
        answer: "Mars",
    },
    {
        category: "Math",
        question: "What is the value of π (pi) rounded to two decimal places?",
        choices: ["3.12", "3.14", "3.15"],
        answer: "3.14",
    },
    ];

function getRandomQuestion(questions) {
    const randomIndex = Math.floor(Math.random() * questions.length);
    const randomQuestion = questions[randomIndex];
    return randomQuestion;
}

const selectedQuestion = getRandomQuestion(questions);

function getRandomComputerChoice(choices) {
    const randomIndex = Math.floor(Math.random() * choices.length);
    const randomChoice = choices[randomIndex];
    return randomChoice;
}

const computerChoice = getRandomComputerChoice(selectedQuestion.choices);

function getResults(question, choice) {
    if(choice == question.answer) {
        return "The computer's choice is correct!";
    } else {
        return `The computer's choice is wrong. The correct answer is: ${question.answer}`
    }
}



console.log(selectedQuestion.question);
console.log(computerChoice);
console.log(getResults(selectedQuestion, computerChoice));
