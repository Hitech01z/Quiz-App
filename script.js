const questions = [
    {
        question: "which is the larger animal in the world?",
        answers:  [
            {text: "Shark", correct: false},
            {text: "Blue Whale", correct: true},
            {text: "Elephant", correct: false},
            {text: "Giraffe", correct: false}
        ]
    },
    {
           question: "What give illumination to the earth during the day?",
        answers:  [
            {text: "Sun", correct: true},
            {text: "Moon", correct: false},
            {text: "Star", correct: false},
            {text: "Satellite", correct: false}
        ]
    },
    {
           question: "What is the name of the first man on earth?",
        answers:  [
            {text: "Joseph", correct: false},
            {text: "Daniel", correct: false},
            {text: "Adam", correct: true},
            {text: "Eve", correct: false}
        ]
    },
    {
           question: "These are list of food except",
        answers:  [
            {text:"Rice", correct: false},
            {text:"Beans", correct: false},
            {text:"Yam", correct: false},
            {text:"Plate", correct: true}
        ]
    },
    {
           question: "Who created the heavens and earth?",
        answers:  [
            {text: "God", correct: true},
            {text: "Devil", correct: false},
            {text: "Satan", correct: false},
            {text: "People", correct: false}
        ]
    }
    
];
const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-button")

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer)
    })
}


function resetState(){
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }else{
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
         if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
        nextButton.style.display = "block";
    } 

    function showScore(){
        resetState();
        questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
    }

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
       
startQuiz();