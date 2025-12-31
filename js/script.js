const quizBox = document.querySelector('.quizBox')
const questionNum = document.querySelector('.questionNum')
const scoreNum = document.querySelector('.scoreNum')
const questionText = document.querySelector('.questionText')
const questionList = document.querySelector('.list-group')
const questionBtn = document.querySelector('.next-btn')
const resultBox = document.querySelector('.resultBox')
const finalScore = document.querySelector('.finalScore')
const resultText = document.querySelector('.resultText')

let questions = []
let currentIndex = 0
let score = 0

async function getAllQuestin(){
    const { data: res } = await axios.get('http://localhost:2404/questions')
    questions = res 

    showQuestion()
}
const showQuestion = function(){
    const question = questions[currentIndex]
    questionText.textContent = question.question
    questionList.textContent = ''
    scoreNum.textContent = score
    question.options.forEach((el, idx) => {
        let li = document.createElement('li')
        li.className = "list-group-item list-group-item-action"
        li.textContent = el

        li.onclick = () => setAnswer(li, idx)
        questionList.appendChild(li)
    })
}

function setAnswer(el, idx){
    const correctIndex = questions[currentIndex].correctAnswer;
    if(questionList){
        [...questionList.children].forEach(li => li.onclick = null)
    }
    if(idx === correctIndex){
       el.classList.add('list-group-item-success')
       score += questions[correctIndex].points;
    }else{
        el.classList.add('list-group-item-danger')
        questionList.children[correctIndex].classList.add('list-group-item-success')
    }
    questionBtn.classList.remove('d-none')
}
questionBtn.onclick = () => {
    currentIndex++
    if(currentIndex < questions.length){
        showQuestion()
    }else{
        showResult()
    }
}

function showResult(){
    resultBox.classList.remove('d-none')
    quizBox.classList.add('d-none')
    finalScore.textContent = `
        Score ${score}/${questions.reduce((accum, curItem) => accum+curItem?.points, 0)}
    `
}

getAllQuestin()

// 1.07.39