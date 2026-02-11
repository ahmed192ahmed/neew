// Quiz Application Logic for Doctor's Path Academy

// State Management
let currentFile = null;
let currentMode = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let quizQuestions = [];
let answered = false;

// DOM Elements
const screens = {
    fileSelection: document.getElementById('file-selection'),
    modeSelection: document.getElementById('mode-selection'),
    quizScreen: document.getElementById('quiz-screen'),
    resultsScreen: document.getElementById('results-screen')
};

// Initialize background image support
function initBackgroundImage() {
    const bgImage = document.getElementById('background-image');
    const overlay = document.querySelector('.overlay');
    
    // Check if there's a background image in the same directory
    // Common image extensions
    const possibleImages = ['background.jpg', 'background.png', 'bg.jpg', 'bg.png', 'background.jpeg', 'bg.jpeg'];
    
    // For NetLife upload, users will add their image and update this path
    // This is a placeholder that can be updated
    const userProvidedImage = localStorage.getItem('quizBackgroundImage');
    
    if (userProvidedImage) {
        bgImage.src = userProvidedImage;
        bgImage.style.display = 'block';
    } else {
        // Check for local images (for development)
        // In production, the image would be uploaded to NetLife
        // Default gradient will show if no image is found
        overlay.style.background = 'linear-gradient(135deg, rgba(15, 20, 30, 0.9) 0%, rgba(26, 35, 50, 0.85) 100%)';
    }
}

// Function to set background image (can be called from console or event)
function setBackgroundImage(imagePath) {
    const bgImage = document.getElementById('background-image');
    bgImage.src = imagePath;
    bgImage.style.display = 'block';
    localStorage.setItem('quizBackgroundImage', imagePath);
}

// Screen Navigation
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// File Selection
function selectFile(fileId) {
    currentFile = fileId;
    quizQuestions = [...questionBank[fileId].questions];
    userAnswers = new Array(quizQuestions.length).fill(null);
    currentQuestionIndex = 0;
    showScreen('modeSelection');
}

// Mode Selection
function selectMode(mode) {
    currentMode = mode;
    document.getElementById('quiz-title').textContent = questionBank[currentFile].title;
    document.getElementById('mode-badge').textContent = mode === 'practice' ? 'Practice Mode' : 'Test Mode';
    document.getElementById('mode-badge').className = 'mode-badge ' + mode;
    
    if (mode === 'test') {
        document.getElementById('finish-btn').style.display = 'block';
    } else {
        document.getElementById('finish-btn').style.display = 'none';
    }
    
    showScreen('quizScreen');
    loadQuestion();
}

// Back Button
function goBack() {
    if (screens.modeSelection.classList.contains('active')) {
        showScreen('fileSelection');
    } else if (screens.quizScreen.classList.contains('active')) {
        showScreen('modeSelection');
    }
}

// Load Question
function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    answered = false;
    
    // Update question text
    document.getElementById('question-text').textContent = question.question;
    
    // Update progress
    updateProgress();
    
    // Generate options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const letters = ['a', 'b', 'c', 'd'];
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = index;
        optionDiv.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span class="option-text">${option}</span>
        `;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Hide feedback
    document.getElementById('feedback-container').style.display = 'none';
    
    // Update navigation buttons
    updateNavButtons();
    
    // Restore previous answer if any
    if (userAnswers[currentQuestionIndex] !== null) {
        restoreAnswer();
    }
}

// Update Progress Bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-counter').textContent = 
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
}

// Select Answer
function selectAnswer(index) {
    if (answered) return;
    
    answered = true;
    userAnswers[currentQuestionIndex] = index;
    
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));
    
    // Highlight selected option
    options[index].classList.add('selected');
    
    if (currentMode === 'practice') {
        // Show correct/incorrect immediately
        options[question.correct].classList.add('correct');
        
        if (index !== question.correct) {
            options[index].classList.add('incorrect');
            showFeedback(false, question.options[question.correct]);
        } else {
            showFeedback(true);
        }
    } else {
        // Test mode - no feedback shown
        showFeedbackTest();
    }
}

// Show Feedback (Practice Mode)
function showFeedback(isCorrect, correctAnswer = '') {
    const feedbackContainer = document.getElementById('feedback-container');
    const feedbackMessage = document.getElementById('feedback-message');
    
    feedbackContainer.style.display = 'block';
    
    if (isCorrect) {
        feedbackContainer.className = 'feedback-container correct';
        feedbackMessage.innerHTML = '✓ Correct! Well done!';
    } else {
        feedbackContainer.className = 'feedback-container incorrect';
        feedbackMessage.innerHTML = `✗ Incorrect. The correct answer is: ${correctAnswer}`;
    }
}

// Show Feedback (Test Mode)
function showFeedbackTest() {
    const feedbackContainer = document.getElementById('feedback-container');
    feedbackContainer.style.display = 'none';
}

// Restore Previous Answer
function restoreAnswer() {
    const savedAnswer = userAnswers[currentQuestionIndex];
    if (savedAnswer !== null) {
        const question = quizQuestions[currentQuestionIndex];
        const options = document.querySelectorAll('.option');
        
        answered = true;
        options.forEach(opt => opt.classList.add('disabled'));
        options[savedAnswer].classList.add('selected');
        
        if (currentMode === 'practice') {
            options[question.correct].classList.add('correct');
            
            if (savedAnswer !== question.correct) {
                options[savedAnswer].classList.add('incorrect');
                showFeedback(false, question.options[question.correct]);
            } else {
                showFeedback(true);
            }
        }
    }
}

// Navigation
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

// Update Navigation Buttons
function updateNavButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.style.display = 'none';
        if (currentMode === 'test') {
            document.getElementById('finish-btn').style.display = 'block';
        }
    } else {
        nextBtn.style.display = 'inline-block';
        document.getElementById('finish-btn').style.display = 'none';
    }
}

// Finish Quiz
function finishQuiz() {
    calculateResults();
    showScreen('resultsScreen');
}

// Calculate Results
function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    
    quizQuestions.forEach((question, index) => {
        if (userAnswers[index] === null) {
            unanswered++;
        } else if (userAnswers[index] === question.correct) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    const totalAnswered = correct + incorrect;
    const percentage = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : 0;
    
    // Update stats
    document.getElementById('correct-count').textContent = correct;
    document.getElementById('incorrect-count').textContent = incorrect;
    document.getElementById('unanswered-count').textContent = unanswered;
    document.getElementById('score-details').textContent = `${correct}/${quizQuestions.length} correct`;
    document.getElementById('score-percentage').textContent = percentage + '%';
    
    // Animate score circle
    setTimeout(() => {
        const circle = document.getElementById('score-circle');
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }, 100);
    
    // Update score color based on percentage
    const percentageText = document.getElementById('score-percentage');
    if (percentage >= 70) {
        percentageText.style.color = '#4ecdc4';
    } else if (percentage >= 50) {
        percentageText.style.color = '#ffd93d';
    } else {
        percentageText.style.color = '#ff6b6b';
    }
}

// Restart Quiz
function restartQuiz() {
    userAnswers = new Array(quizQuestions.length).fill(null);
    currentQuestionIndex = 0;
    loadQuestion();
    showScreen('quizScreen');
}

// New Quiz
function newQuiz() {
    currentFile = null;
    currentMode = null;
    currentQuestionIndex = 0;
    userAnswers = [];
    quizQuestions = [];
    showScreen('fileSelection');
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!screens.quizScreen.classList.contains('active')) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            if (!document.getElementById('prev-btn').disabled) {
                previousQuestion();
            }
            break;
        case 'ArrowRight':
            if (currentQuestionIndex < quizQuestions.length - 1) {
                nextQuestion();
            }
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            const num = parseInt(e.key) - 1;
            if (num >= 0 && num < 4 && !answered) {
                selectAnswer(num);
            }
            break;
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initBackgroundImage();
});

// Export for external use
window.setBackgroundImage = setBackgroundImage;
