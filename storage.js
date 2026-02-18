function saveQuizAnswers(answers) {
    localStorage.setItem('quizAnswers', JSON.stringify(answers));
}

function getQuizAnswers() {
    const answers = localStorage.getItem('quizAnswers');
    return answers ? JSON.parse(answers) : [];
}

function saveQuizResult(result) {
    localStorage.setItem('quizResult', JSON.stringify(result));
}

function getQuizResult() {
    const result = localStorage.getItem('quizResult');
    return result ? JSON.parse(result) : null;
}

function clearQuizData() {
    localStorage.removeItem('quizAnswers');
    localStorage.removeItem('quizResult');
}

function calculateCoffeeMatch(answers) {
    let scores = {
        intensity: 0,
        acidity: 0,
        body: 0
    };

    let preferredFlavors = [];
    let flavorCount = {};

    answers.forEach(answer => {
        if (answer.points) {
            scores.intensity += answer.points.intensity || 0;
            scores.acidity += answer.points.acidity || 0;
            scores.body += answer.points.body || 0;
        }
        if (answer.flavors) {
            answer.flavors.forEach(flavor => {
                preferredFlavors.push(flavor);
                flavorCount[flavor] = (flavorCount[flavor] || 0) + 1;
            });
        }
    });

    const numAnswersWithPoints = answers.filter(a => a.points).length;
    if (numAnswersWithPoints > 0) {
        scores.intensity = Math.round(scores.intensity / numAnswersWithPoints);
        scores.acidity = Math.round(scores.acidity / numAnswersWithPoints); 
        scores.body = Math.round(scores.body / numAnswersWithPoints);
    }

    let bestMatch = null;
    let bestScore = -Infinity;

    const intensityWeight = 2.5;
    const acidityWeight = 2.5;
    const bodyWeight = 2.5;

    coffeeDatabase.forEach(coffee => {
        let score = 0;

        const intensityTarget = scores.intensity * intensityWeight;
        const acidityTarget = scores.acidity * acidityWeight;
        const bodyTarget = scores.body * bodyWeight;

        const intensityDiff = Math.abs(coffee.intensity - intensityTarget);
        const acidityDiff = Math.abs(coffee.acidity - acidityTarget);
        const bodyDiff = Math.abs(coffee.body - bodyTarget);

        score = -((intensityDiff * 0.4) + (acidityDiff * 0.4) + (bodyDiff * 0.4));

        let flavorMatches = 0;
        preferredFlavors.forEach(flavor => {
            if (coffee.flavors) {
                coffee.flavors.forEach(coffeFlavor => {
                    if (coffeFlavor.toLowerCase().includes(flavor.toLowerCase()) || 
                        flavor.toLowerCase().includes(coffeFlavor.toLowerCase())) {
                        flavorMatches++;
                    }
                });
            }
        });

        if (flavorMatches > 0) {
            score += (flavorMatches * 3);
        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = coffee;
        }
    });

    if (!bestMatch && coffeeDatabase.length > 0) {
        bestMatch = coffeeDatabase[0];
    }

    return bestMatch;
}