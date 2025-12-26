// Quiz Application Logic - Enhanced with Timer, Pause, Score Card, and Exit
let currentQuestions = [...questionsData];
let userAnswers = {};
let showingAnswers = false;
let randomizedOptions = false;
let isPaused = false;
let startTime = null;
let elapsedTime = 0;
let timerInterval = null;

// DOM Elements
const quizContainer = document.getElementById('quizContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const resultsSection = document.getElementById('resultsSection');
const scoreDisplay = document.getElementById('scoreDisplay');
const answerKeyContent = document.getElementById('answerKeyContent');
const timerText = document.getElementById('timerText');
const timerStatus = document.getElementById('timerStatus');

// Control Elements
const setFilter = document.getElementById('setFilter');
const sectionFilter = document.getElementById('sectionFilter');
const difficultyFilter = document.getElementById('difficultyFilter');
const showAnswersBtn = document.getElementById('showAnswersBtn');
const resetBtn = document.getElementById('resetBtn');
const pauseBtn = document.getElementById('pauseBtn');
const scoreCardBtn = document.getElementById('scoreCardBtn');
const reviewBtn = document.getElementById('reviewBtn');
const retakeBtn = document.getElementById('retakeBtn');

// Pause/Resume Elements
const pauseOverlay = document.getElementById('pauseOverlay');
const resumeBtn = document.getElementById('resumeBtn');

// Modal Elements
const scoreCardModal = document.getElementById('scoreCardModal');
const closeScoreCard = document.getElementById('closeScoreCard');
const continueQuizBtn = document.getElementById('continueQuizBtn');

// Initialize Quiz
function initQuiz() {
    startTimer();
    renderQuestions();
    renderAnswerKey();
    updateProgress();
    attachEventListeners();
}

// Timer Functions
function startTimer() {
    if (!startTime) {
        startTime = Date.now() - elapsedTime;
    }
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (!isPaused) {
        elapsedTime = Date.now() - startTime;
        const hours = Math.floor(elapsedTime / 3600000);
        const minutes = Math.floor((elapsedTime % 3600000) / 60000);
        const seconds = Math.floor((elapsedTime % 60000) / 1000);

        timerText.textContent =
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

function pauseTimer() {
    isPaused = true;
    timerStatus.textContent = 'PAUSED';
    timerStatus.classList.add('paused');
}

function resumeTimer() {
    isPaused = false;
    startTime = Date.now() - elapsedTime;
    timerStatus.textContent = '';
    timerStatus.classList.remove('paused');
}

function stopTimer() {
    clearInterval(timerInterval);
}

// Render Questions
function renderQuestions() {
    quizContainer.innerHTML = '';

    currentQuestions.forEach((q, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.dataset.questionId = q.id;

        // Question Header
        const questionHeader = document.createElement('div');
        questionHeader.className = 'question-header';

        const badges = document.createElement('div');
        badges.className = 'question-badges';
        badges.innerHTML = `
            <span class="badge badge-set">Set ${q.set}</span>
            <span class="badge badge-${q.section}">${getSectionLabel(q.section)}</span>
            <span class="badge badge-${q.difficulty}">${q.difficulty}</span>
            ${q.type === 'map' ? '<span class="badge badge-map">🗺️ Map</span>' : ''}
        `;

        questionHeader.appendChild(badges);

        // Question Text
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.innerHTML = `<strong>Q${index + 1}.</strong> ${q.question}`;

        // Options
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        const optionsToRender = randomizedOptions ?
            shuffleOptionsWithCorrect(q.options, q.correct) :
            { options: q.options, correctIndex: q.correct };

        optionsToRender.options.forEach((option, optIndex) => {
            const optionLabel = document.createElement('label');
            optionLabel.className = 'option-label';

            const isCorrect = optIndex === optionsToRender.correctIndex;
            const isSelected = userAnswers[q.id] === optIndex;

            if (showingAnswers) {
                if (isCorrect) {
                    optionLabel.classList.add('correct-answer');
                }
                if (isSelected && !isCorrect) {
                    optionLabel.classList.add('wrong-answer');
                }
            } else if (isSelected) {
                optionLabel.classList.add('selected');
            }

            optionLabel.innerHTML = `
                <input type="radio" 
                       name="question-${q.id}" 
                       value="${optIndex}" 
                       ${isSelected ? 'checked' : ''}
                       ${showingAnswers ? 'disabled' : ''}>
                <span class="option-text">
                    <span class="option-letter">${String.fromCharCode(65 + optIndex)}</span>
                    ${option}
                </span>
            `;

            optionsContainer.appendChild(optionLabel);
        });

        // Explanation (shown when answers are revealed)
        const explanationDiv = document.createElement('div');
        explanationDiv.className = 'explanation';
        explanationDiv.style.display = showingAnswers ? 'block' : 'none';
        explanationDiv.innerHTML = `
            <strong>💡 Explanation:</strong> ${q.explanation}
        `;

        // Assemble Question Card
        questionCard.appendChild(questionHeader);
        questionCard.appendChild(questionText);
        questionCard.appendChild(optionsContainer);
        questionCard.appendChild(explanationDiv);

        quizContainer.appendChild(questionCard);
    });
}

// Shuffle options while tracking correct answer
function shuffleOptionsWithCorrect(options, correctIndex) {
    const correctAnswer = options[correctIndex];
    const shuffled = [...options].sort(() => Math.random() - 0.5);
    const newCorrectIndex = shuffled.indexOf(correctAnswer);

    return {
        options: shuffled,
        correctIndex: newCorrectIndex
    };
}

// Get Section Label
function getSectionLabel(section) {
    const labels = {
        'borders': '🗺️ Borders',
        'oceans': '🌊 Oceans',
        'map': '📍 Map-Based'
    };
    return labels[section] || section;
}

// Update Progress
function updateProgress() {
    const answered = Object.keys(userAnswers).length;
    const total = currentQuestions.length;
    const percentage = (answered / total) * 100;

    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${answered}/${total} Answered`;
}

// Calculate Current Score
function calculateCurrentScore() {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    currentQuestions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        if (userAnswer === undefined) {
            unanswered++;
        } else if (userAnswer === q.correct) {
            correct++;
        } else {
            wrong++;
        }
    });

    return { correct, wrong, unanswered, total: currentQuestions.length };
}

// Show Score Card
function showScoreCard() {
    const score = calculateCurrentScore();
    const percentage = ((score.correct / score.total) * 100).toFixed(1);

    const scoreCardContent = document.getElementById('scoreCardContent');
    scoreCardContent.innerHTML = `
        <div class="score-breakdown">
            <div class="score-item">
                <span class="score-label">✅ Correct Answers</span>
                <span class="score-value correct">${score.correct}</span>
            </div>
            <div class="score-item">
                <span class="score-label">❌ Wrong Answers</span>
                <span class="score-value wrong">${score.wrong}</span>
            </div>
            <div class="score-item">
                <span class="score-label">⏳ Unanswered</span>
                <span class="score-value unanswered">${score.unanswered}</span>
            </div>
            <div class="score-item">
                <span class="score-label">📊 Total Questions</span>
                <span class="score-value">${score.total}</span>
            </div>
            <div class="score-item">
                <span class="score-label">🎯 Current Score</span>
                <span class="score-value">${percentage}%</span>
            </div>
            <div class="score-item">
                <span class="score-label">⏱️ Time Elapsed</span>
                <span class="score-value">${timerText.textContent}</span>
            </div>
        </div>
    `;

    scoreCardModal.style.display = 'flex';
}

// Attach Event Listeners
function attachEventListeners() {
    // Answer selection
    quizContainer.addEventListener('change', (e) => {
        if (e.target.type === 'radio') {
            const questionId = parseInt(e.target.name.split('-')[1]);
            const answerIndex = parseInt(e.target.value);
            userAnswers[questionId] = answerIndex;

            // Update visual feedback
            const questionCard = e.target.closest('.question-card');
            questionCard.querySelectorAll('.option-label').forEach(label => {
                label.classList.remove('selected');
            });
            e.target.closest('.option-label').classList.add('selected');

            updateProgress();
            checkQuizCompletion();
        }
    });

    // Set filter
    setFilter.addEventListener('change', applyFilters);

    // Section filter
    sectionFilter.addEventListener('change', applyFilters);

    // Difficulty filter
    difficultyFilter.addEventListener('change', applyFilters);

    // Show answers button
    showAnswersBtn.addEventListener('click', toggleAnswers);

    // Pause button
    pauseBtn.addEventListener('click', () => {
        pauseTimer();
        pauseOverlay.style.display = 'flex';
    });

    // Resume button
    resumeBtn.addEventListener('click', () => {
        resumeTimer();
        pauseOverlay.style.display = 'none';
    });

    // Score Card button
    scoreCardBtn.addEventListener('click', showScoreCard);

    // Close Score Card
    closeScoreCard.addEventListener('click', () => {
        scoreCardModal.style.display = 'none';
    });

    continueQuizBtn.addEventListener('click', () => {
        scoreCardModal.style.display = 'none';
    });

    // Reset button
    // Reset button
    resetBtn.addEventListener('click', resetQuiz);

    // Review button
    reviewBtn.addEventListener('click', () => {
        resultsSection.style.display = 'none';
        showingAnswers = true;
        renderQuestions();
        showAnswersBtn.textContent = '🔒 Answers Shown';
    });

    // Retake button
    retakeBtn.addEventListener('click', () => {
        resetQuiz();
        resultsSection.style.display = 'none';
    });

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === scoreCardModal) {
            scoreCardModal.style.display = 'none';
        }
    });
}

// Apply Filters
function applyFilters() {
    const set = setFilter.value;
    const section = sectionFilter.value;
    const difficulty = difficultyFilter.value;

    currentQuestions = questionsData.filter(q => {
        const setMatch = set === 'all' || q.set === parseInt(set);
        const sectionMatch = section === 'all' || q.section === section;
        const difficultyMatch = difficulty === 'all' || q.difficulty === difficulty;
        return setMatch && sectionMatch && difficultyMatch;
    });

    // Reset user answers for filtered out questions
    const currentIds = currentQuestions.map(q => q.id);
    Object.keys(userAnswers).forEach(id => {
        if (!currentIds.includes(parseInt(id))) {
            delete userAnswers[parseInt(id)];
        }
    });

    renderQuestions();
    updateProgress();
    resultsSection.style.display = 'none';
}

// Toggle Answers
function toggleAnswers() {
    showingAnswers = !showingAnswers;
    showAnswersBtn.textContent = showingAnswers ? '🔒 Answers Shown' : '👁️ Show Answers';
    showAnswersBtn.classList.toggle('active', showingAnswers);
    renderQuestions();
}

// Reset Quiz
function resetQuiz() {
    if (confirm('Are you sure you want to reset the quiz? All your answers will be cleared.')) {
        userAnswers = {};
        showingAnswers = false;
        randomizedOptions = false;
        setFilter.value = 'all';
        sectionFilter.value = 'all';
        difficultyFilter.value = 'all';
        currentQuestions = [...questionsData];

        // Reset timer
        stopTimer();
        startTime = null;
        elapsedTime = 0;
        isPaused = false;
        timerText.textContent = '00:00:00';
        timerStatus.textContent = '';
        timerStatus.classList.remove('paused');
        startTimer();

        showAnswersBtn.textContent = '👁️ Show Answers';
        showAnswersBtn.classList.remove('active');

        resultsSection.style.display = 'none';
        renderQuestions();
        updateProgress();
    }
}

// Check Quiz Completion
function checkQuizCompletion() {
    const answered = Object.keys(userAnswers).length;
    const total = currentQuestions.length;

    if (answered === total && !showingAnswers) {
        setTimeout(() => {
            if (confirm('You have answered all questions! Would you like to see your results?')) {
                showResults();
            }
        }, 500);
    }
}

// Show Results
function showResults() {
    stopTimer();

    let correct = 0;
    let wrong = 0;

    currentQuestions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        if (userAnswer === q.correct) {
            correct++;
        } else if (userAnswer !== undefined) {
            wrong++;
        }
    });

    const total = currentQuestions.length;
    const percentage = ((correct / total) * 100).toFixed(1);

    let grade = '';
    let gradeClass = '';
    if (percentage >= 90) {
        grade = 'Excellent! 🌟';
        gradeClass = 'grade-excellent';
    } else if (percentage >= 75) {
        grade = 'Very Good! 👍';
        gradeClass = 'grade-good';
    } else if (percentage >= 60) {
        grade = 'Good! 😊';
        gradeClass = 'grade-average';
    } else {
        grade = 'Keep Practicing! 📚';
        gradeClass = 'grade-poor';
    }

    scoreDisplay.innerHTML = `
        <div class="score-card ${gradeClass}">
            <h3>${grade}</h3>
            <div class="score-stats">
                <div class="stat">
                    <span class="stat-value">${correct}</span>
                    <span class="stat-label">Correct</span>
                </div>
                <div class="stat">
                    <span class="stat-value">${wrong}</span>
                    <span class="stat-label">Wrong</span>
                </div>
                <div class="stat">
                    <span class="stat-value">${percentage}%</span>
                    <span class="stat-label">Score</span>
                </div>
                <div class="stat">
                    <span class="stat-value">${timerText.textContent}</span>
                    <span class="stat-label">Time</span>
                </div>
            </div>
        </div>
    `;

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Render Answer Key
function renderAnswerKey() {
    const sections = {
        'borders': [],
        'oceans': [],
        'map': []
    };

    questionsData.forEach(q => {
        sections[q.section].push(q);
    });

    let html = '';

    Object.keys(sections).forEach(section => {
        if (sections[section].length > 0) {
            html += `
                <div class="answer-key-section">
                    <h3>${getSectionLabel(section)}</h3>
                    <div class="answer-key-list">
            `;

            sections[section].forEach((q, index) => {
                const correctOption = q.options[q.correct];
                html += `
                    <div class="answer-key-item">
                        <div class="answer-key-question">
                            <strong>Q${q.id}.</strong> ${q.question}
                        </div>
                        <div class="answer-key-answer">
                            <strong>Answer:</strong> ${String.fromCharCode(65 + q.correct)}. ${correctOption}
                        </div>
                        <div class="answer-key-explanation">
                            ${q.explanation}
                        </div>
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        }
    });

    answerKeyContent.innerHTML = html;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initQuiz);
