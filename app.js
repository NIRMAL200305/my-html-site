// State Management
let currentSlide = 0;
let totalSlides = questions.sets.length;
let userAnswers = Array(350).fill(null);
let timerSeconds = 60 * 60; // 1 hour
let timerInterval;
let isTestSubmitted = false;

// Initialize
function init() {
    renderSlideDots();
    renderQuickNav();
    renderSlide(currentSlide);
    startTimer();
    updateStats();
}

// Render Slide
function renderSlide(slideIndex) {
    const slide = questions.sets[slideIndex];
    const container = document.getElementById('questionsContainer');
    
    let html = '';
    slide.questions.forEach((question, index) => {
        const globalIndex = slideIndex * 10 + index;
        const userAnswer = userAnswers[globalIndex];
        const correctAnswer = question.correct;
        
        html += `
            <div class="question-card ${userAnswer !== null ? 'answered' : ''}" id="question-${globalIndex}">
                <div class="question-number">${question.number}</div>
                <div class="question-text">${question.text}</div>
                <div class="options-grid">
                    ${question.options.map((option, optIndex) => {
                        let optionClass = 'option';
                        if (userAnswer === optIndex) optionClass += ' selected';
                        if (isTestSubmitted) {
                            if (optIndex === correctAnswer) optionClass += ' correct';
                            else if (userAnswer === optIndex && userAnswer !== correctAnswer) optionClass += ' incorrect';
                        }
                        
                        return `
                            <div class="${optionClass}" 
                                 onclick="${!isTestSubmitted ? `selectAnswer(${globalIndex}, ${optIndex})` : ''}">
                                <div class="option-letter">${String.fromCharCode(65 + optIndex)}</div>
                                <div class="option-text">${option}</div>
                                ${userAnswer === optIndex ? '<i class="fas fa-check" style="margin-left: auto;"></i>' : ''}
                                ${isTestSubmitted && optIndex === correctAnswer ? '<i class="fas fa-check-circle" style="margin-left: auto; color: var(--success);"></i>' : ''}
                                ${isTestSubmitted && userAnswer === optIndex && userAnswer !== correctAnswer ? '<i class="fas fa-times-circle" style="margin-left: auto; color: var(--danger);"></i>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
                ${isTestSubmitted ? `
                    <div class="explanation show">
                        <div class="explanation-title">Explanation:</div>
                        <div>${question.explanation}</div>
                    </div>
                ` : ''}
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Update UI
    document.getElementById('slideTitle').textContent = slide.title;
    document.getElementById('slideQuestions').textContent = `${slide.questions[0].number}-${slide.questions[slide.questions.length - 1].number}`;
    document.getElementById('currentSlide').textContent = `${slideIndex + 1}/${totalSlides}`;
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = slideIndex === 0;
    document.getElementById('nextBtn').disabled = slideIndex === totalSlides - 1;
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === slideIndex) {
            dot.classList.add('active');
        }
        
        // Check if slide is completed
        const startIdx = index * 10;
        const endIdx = startIdx + 10;
        const answeredInSlide = userAnswers.slice(startIdx, endIdx).filter(a => a !== null).length;
        if (answeredInSlide > 0) {
            dot.classList.add('answered');
        }
    });
    
    updateStats();
}

// Render Slide Dots
function renderSlideDots() {
    const container = document.getElementById('slideDots');
    container.innerHTML = '';
    
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (i === 0) dot.classList.add('active');
        dot.textContent = i + 1;
        dot.onclick = () => {
            currentSlide = i;
            renderSlide(i);
        };
        container.appendChild(dot);
    }
}

// Render Quick Navigation
function renderQuickNav() {
    const container = document.getElementById('quickNav');
    container.innerHTML = '';
    
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (i === 0) dot.classList.add('active');
        dot.textContent = i + 1;
        dot.onclick = () => {
            currentSlide = i;
            renderSlide(i);
        };
        container.appendChild(dot);
    }
}

// Select Answer
function selectAnswer(questionIndex, answerIndex) {
    if (isTestSubmitted) return;
    
    userAnswers[questionIndex] = answerIndex;
    
    // Update UI
    const questionCard = document.getElementById(`question-${questionIndex}`);
    questionCard.classList.add('answered');
    
    const options = questionCard.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === answerIndex) {
            option.classList.add('selected');
            option.innerHTML = `
                <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                <div class="option-text">${option.querySelector('.option-text').textContent}</div>
                <i class="fas fa-check" style="margin-left: auto;"></i>
            `;
        }
    });
    
    // Update slide dot if all questions in slide are answered
    const slideIndex = Math.floor(questionIndex / 10);
    const startIdx = slideIndex * 10;
    const endIdx = startIdx + 10;
    const answeredInSlide = userAnswers.slice(startIdx, endIdx).filter(a => a !== null).length;
    
    if (answeredInSlide === 10) {
        document.querySelectorAll('.dot')[slideIndex].classList.add('answered');
    }
    
    updateStats();
}

// Change Slide
function changeSlide(delta) {
    const newSlide = currentSlide + delta;
    if (newSlide >= 0 && newSlide < totalSlides) {
        currentSlide = newSlide;
        renderSlide(currentSlide);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Update Statistics
function updateStats() {
    const totalAnswered = userAnswers.filter(a => a !== null).length;
    const correctAnswers = userAnswers.reduce((count, answer, index) => {
        const slideIndex = Math.floor(index / 10);
        const questionIndex = index % 10;
        if (answer !== null && answer === questions.sets[slideIndex].questions[questionIndex].correct) {
            return count + 1;
        }
        return count;
    }, 0);
    
    // Update counters
    document.getElementById('answeredCount').textContent = totalAnswered;
    document.getElementById('correctCount').textContent = correctAnswers;
    
    // Update progress
    const progressPercent = Math.round((totalAnswered / 350) * 100);
    document.getElementById('progressFill').style.width = `${progressPercent}%`;
    document.getElementById('progressText').textContent = `${progressPercent}% Complete`;
    
    // Update accuracy
    const accuracyPercent = totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;
    document.getElementById('accuracyText').textContent = `${accuracyPercent}% Accuracy`;
    document.getElementById('answeredPercent').textContent = `${progressPercent}%`;
    document.getElementById('correctPercent').textContent = `${accuracyPercent}%`;
}

// Timer
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timerSeconds--;
        updateTimer();
        
        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            submitTest();
        }
    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Submit Test
function submitTest() {
    clearInterval(timerInterval);
    isTestSubmitted = true;
    
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    
    // Calculate results
    userAnswers.forEach((answer, index) => {
        const slideIndex = Math.floor(index / 10);
        const questionIndex = index % 10;
        const correctAnswer = questions.sets[slideIndex].questions[questionIndex].correct;
        
        if (answer === null) {
            unanswered++;
        } else if (answer === correctAnswer) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    // Update results display
    document.getElementById('finalScore').textContent = `${correct}/350`;
    document.getElementById('resultCorrect').textContent = correct;
    document.getElementById('resultIncorrect').textContent = incorrect;
    document.getElementById('resultUnanswered').textContent = unanswered;
    
    const totalAnswered = correct + incorrect;
    const correctAccuracy = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : 0;
    document.getElementById('correctAccuracy').textContent = `${correctAccuracy}%`;
    
    // Score message
    const percentage = (correct / 350) * 100;
    let message = '';
    if (percentage >= 90) {
        message = 'Outstanding! Mastery level achieved in medical genetics.';
    } else if (percentage >= 80) {
        message = 'Excellent! Strong understanding of genetic concepts.';
    } else if (percentage >= 70) {
        message = 'Good. Solid foundation in medical genetics.';
    } else if (percentage >= 60) {
        message = 'Fair. Some areas need review and practice.';
    } else {
        message = 'Needs improvement. Focus on fundamental genetics concepts.';
    }
    
    document.getElementById('scoreMessage').textContent = message;
    
    // Show results
    document.getElementById('resultsContainer').classList.add('show');
    
    // Re-render current slide to show correct answers
    renderSlide(currentSlide);
    
    // Scroll to results
    document.getElementById('resultsContainer').scrollIntoView({ behavior: 'smooth' });
}

// Reset Test
function resetTest() {
    if (confirm('Are you sure you want to reset all answers? This cannot be undone.')) {
        userAnswers = Array(350).fill(null);
        timerSeconds = 60 * 60;
        isTestSubmitted = false;
        
        // Reset UI
        document.querySelectorAll('.question-card').forEach(card => {
            card.classList.remove('answered');
        });
        
        document.querySelectorAll('.dot').forEach(dot => {
            dot.classList.remove('answered');
        });
        
        document.getElementById('resultsContainer').classList.remove('show');
        
        // Reinitialize
        renderSlide(currentSlide);
        startTimer();
        updateStats();
        
        alert('All answers have been reset. Timer restarted to 60:00.');
    }
}

// Show Answers
function showAnswers() {
    if (!isTestSubmitted) {
        if (confirm('Showing answers will submit your test. Continue?')) {
            submitTest();
        }
    }
}

// Download Results
function downloadResults() {
    let report = 'MEDICAL GENETICS ASSESSMENT RESULTS\n';
    report += '========================================\n\n';
    
    report += `Assessment Date: ${new Date().toLocaleDateString()}\n`;
    report += `Time Completed: ${new Date().toLocaleTimeString()}\n`;
    report += `Total Questions: 350\n\n`;
    
    // Calculate stats
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    
    userAnswers.forEach((answer, index) => {
        const slideIndex = Math.floor(index / 10);
        const questionIndex = index % 10;
        const question = questions.sets[slideIndex].questions[questionIndex];
        const correctAnswer = question.correct;
        
        if (answer === null) unanswered++;
        else if (answer === correctAnswer) correct++;
        else incorrect++;
    });
    
    report += `RESULTS SUMMARY\n`;
    report += `---------------\n`;
    report += `Correct Answers: ${correct}\n`;
    report += `Incorrect Answers: ${incorrect}\n`;
    report += `Unanswered: ${unanswered}\n`;
    report += `Score: ${correct}/350 (${Math.round((correct/350)*100)}%)\n\n`;
    
    report += `DETAILED QUESTION ANALYSIS\n`;
    report += `-------------------------\n\n`;
    
    userAnswers.forEach((answer, index) => {
        const slideIndex = Math.floor(index / 10);
        const questionIndex = index % 10;
        const question = questions.sets[slideIndex].questions[questionIndex];
        
        report += `Q${question.number}: ${question.text}\n`;
        report += `Your Answer: ${answer !== null ? String.fromCharCode(65 + answer) + ') ' + question.options[answer] : 'Not answered'}\n`;
        report += `Correct Answer: ${String.fromCharCode(65 + question.correct)}) ${question.options[question.correct]}\n`;
        report += `Status: ${answer === question.correct ? 'CORRECT' : answer === null ? 'UNANSWERED' : 'INCORRECT'}\n`;
        report += `Explanation: ${question.explanation}\n\n`;
    });
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `genetics-results-${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Review Incorrect
function reviewIncorrect() {
    const incorrectIndices = [];
    userAnswers.forEach((answer, index) => {
        const slideIndex = Math.floor(index / 10);
        const questionIndex = index % 10;
        if (answer !== null && answer !== questions.sets[slideIndex].questions[questionIndex].correct) {
            incorrectIndices.push(index);
        }
    });
    
    if (incorrectIndices.length > 0) {
        const slideIndex = Math.floor(incorrectIndices[0] / 10);
        currentSlide = slideIndex;
        renderSlide(currentSlide);
        alert(`You have ${incorrectIndices.length} incorrect answers to review.`);
    } else {
        alert('No incorrect answers to review! Great job!');
    }
}

// Restart Test
function restartTest() {
    if (confirm('Are you sure you want to restart the test? All answers will be lost.')) {
        userAnswers = Array(350).fill(null);
        timerSeconds = 60 * 60;
        currentSlide = 0;
        isTestSubmitted = false;
        document.getElementById('resultsContainer').classList.remove('show');
        init();
        alert('Test restarted. Good luck!');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);