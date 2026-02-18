let currentQuestion = 0;
let answers = [];

document.addEventListener('DOMContentLoaded', function() {
    clearQuizData();
    loadQuestion();
    updateProgress();
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
});

function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    const questionContainer = document.getElementById('questionContainer');

    questionContainer.innerHTML = `
        <h2>${question.question}</h2>
        <div class="options-grid">
            ${question.options.map((option, index) => `
                <div class="option-card" data-index="${index}">
                    ${option.text}
                </div>
            `).join('')}
        </div>
    `;

    const options = questionContainer.querySelectorAll('.option-card');
    options.forEach(option => {
        option.addEventListener('click', function() {
            options.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');

            const selectedIndex = parseInt(this.dataset.index);
            const selectedOption = question.options[selectedIndex];

            answers[currentQuestion] = {
                questionId: question.id,
                answer: selectedOption.value,
                ...selectedOption
            };

            document.getElementById('nextBtn').disabled = false;
        });
    });

    if (answers[currentQuestion]) {
        const savedAnswer = answers[currentQuestion];
        const savedIndex = question.options.findIndex(opt => opt.value === savedAnswer.answer);
        if (savedIndex !== -1) {
            options[savedIndex].classList.add('selected');
            document.getElementById('nextBtn').disabled = false;
        }
    }
}

function updateProgress() {
    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = currentQuestion + 1;

    document.getElementById('prevBtn').disabled = currentQuestion === 0;

    if (currentQuestion === quizQuestions.length - 1) {
        const nextBtn = document.getElementById('nextBtn');
        nextBtn.innerHTML = '<i class="fas fa-check"></i> إنهاء';
    } else {
        const nextBtn = document.getElementById('nextBtn');
        nextBtn.innerHTML = 'التالي <i class="fas fa-arrow-left"></i>';
    }
}

document.getElementById('nextBtn').addEventListener('click', function() {
    if (!answers[currentQuestion]) {
        return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
        updateProgress();
        this.disabled = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        finishQuiz();
    }
});

document.getElementById('prevBtn').addEventListener('click', function() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
        updateProgress();
        document.getElementById('nextBtn').disabled = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

function finishQuiz() {
    saveQuizAnswers(answers);

    const matchedCoffee = calculateCoffeeMatch(answers);

    const result = {
        coffee: matchedCoffee,
        answers: answers,
        date: new Date().toISOString()
    };

    saveQuizResult(result);

    window.location.href = 'result.html';
}