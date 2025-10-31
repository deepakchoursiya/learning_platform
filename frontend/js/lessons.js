// Lessons & Quizzes JavaScript

// Lesson Content Database
const lessonContent = {
    math: {
        addition: {
            title: "Basic Addition",
            content: [
                {
                    type: "explanation",
                    text: "Addition is combining two or more numbers to get their total sum. The symbol for addition is '+'"
                },
                {
                    type: "example",
                    text: "Example: 3 + 2 = 5\nThis means we have 3 items, add 2 more items, and get 5 items total."
                },
                {
                    type: "question",
                    question: "What is 4 + 3?",
                    options: ["6", "7", "8", "9"],
                    correct: 1,
                    explanation: "4 + 3 = 7. Count: 1, 2, 3, 4... then 5, 6, 7"
                },
                {
                    type: "question",
                    question: "What is 6 + 2?",
                    options: ["7", "8", "9", "10"],
                    correct: 1,
                    explanation: "6 + 2 = 8. Start with 6 and count 2 more: 7, 8"
                }
            ],
            points: 50
        },
        multiplication: {
            title: "Multiplication Tables",
            content: [
                {
                    type: "explanation",
                    text: "Multiplication is repeated addition. 3 × 4 means adding 3 four times: 3 + 3 + 3 + 3 = 12"
                },
                {
                    type: "example",
                    text: "Example: 2 × 5 = 10\nThis means 2 + 2 + 2 + 2 + 2 = 10"
                },
                {
                    type: "question",
                    question: "What is 3 × 4?",
                    options: ["10", "11", "12", "13"],
                    correct: 2,
                    explanation: "3 × 4 = 12. Think: 3 + 3 + 3 + 3 = 12"
                },
                {
                    type: "question",
                    question: "What is 5 × 2?",
                    options: ["8", "9", "10", "11"],
                    correct: 2,
                    explanation: "5 × 2 = 10. Think: 5 + 5 = 10"
                }
            ],
            points: 100
        }
    },
    science: {
        atoms: {
            title: "Atoms & Molecules",
            content: [
                {
                    type: "explanation",
                    text: "Atoms are the smallest units of matter. Everything around us is made of atoms!"
                },
                {
                    type: "example",
                    text: "Example: Water (H₂O) is made of 2 hydrogen atoms and 1 oxygen atom joined together."
                },
                {
                    type: "question",
                    question: "What is the smallest unit of matter?",
                    options: ["Molecule", "Atom", "Cell", "Particle"],
                    correct: 1,
                    explanation: "Atoms are the smallest units of matter that retain the properties of an element."
                },
                {
                    type: "question",
                    question: "How many hydrogen atoms are in water (H₂O)?",
                    options: ["1", "2", "3", "4"],
                    correct: 1,
                    explanation: "H₂O means 2 hydrogen atoms (H₂) and 1 oxygen atom (O)."
                }
            ],
            points: 80
        }
    },
    english: {
        grammar: {
            title: "Grammar Basics",
            content: [
                {
                    type: "explanation",
                    text: "Grammar is the set of rules that help us use language correctly. It includes parts of speech like nouns, verbs, and adjectives."
                },
                {
                    type: "example",
                    text: "Example: 'The cat runs quickly.'\n- 'cat' is a noun (person, place, or thing)\n- 'runs' is a verb (action)\n- 'quickly' is an adverb (describes the verb)"
                },
                {
                    type: "question",
                    question: "What part of speech is 'dog' in the sentence 'The dog barks'?",
                    options: ["Verb", "Noun", "Adjective", "Adverb"],
                    correct: 1,
                    explanation: "'Dog' is a noun because it names a thing (animal)."
                },
                {
                    type: "question",
                    question: "What part of speech is 'run' in 'I run fast'?",
                    options: ["Noun", "Verb", "Adjective", "Adverb"],
                    correct: 1,
                    explanation: "'Run' is a verb because it shows an action."
                }
            ],
            points: 60
        }
    }
};

// Complete Lesson Function
async function completeLesson(subject, lessonType) {
    const lesson = lessonContent[subject]?.[lessonType];
    if (!lesson) {
        showNotification('Lesson content not found!', 'error');
        return;
    }
    
    // Start the lesson
    await startLessonFlow(lesson, subject, lessonType);
}

// Start Lesson Flow
async function startLessonFlow(lesson, subject, lessonType) {
    let currentStep = 0;
    let score = 0;
    let totalQuestions = lesson.content.filter(item => item.type === 'question').length;
    
    // Welcome message
    await Swal.fire({
        title: lesson.title,
        text: 'Ready to start learning? Let\'s go!',
        icon: 'info',
        confirmButtonText: 'Start Lesson!',
        confirmButtonColor: '#6366f1'
    });
    
    // Go through each content item
    for (const item of lesson.content) {
        if (item.type === 'explanation') {
            await showExplanation(item.text);
        } else if (item.type === 'example') {
            await showExample(item.text);
        } else if (item.type === 'question') {
            const isCorrect = await showQuestion(item, currentStep + 1, totalQuestions);
            if (isCorrect) score++;
            currentStep++;
        }
    }
    
    // Calculate final score and points
    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 100;
    const earnedPoints = Math.round((percentage / 100) * lesson.points);
    
    // Update student data
    const studentData = JSON.parse(localStorage.getItem('studentData') || '{}');
    studentData.points = (studentData.points || 0) + earnedPoints;
    studentData.badges = studentData.badges || [];
    
    // Check for new badges
    let newBadge = null;
    if (percentage === 100 && !studentData.badges.includes('Perfect Learner')) {
        studentData.badges.push('Perfect Learner');
        newBadge = 'Perfect Learner';
    } else if (subject === 'math' && !studentData.badges.includes('Math Master')) {
        studentData.badges.push('Math Master');
        newBadge = 'Math Master';
    } else if (subject === 'science' && !studentData.badges.includes('Science Explorer')) {
        studentData.badges.push('Science Explorer');
        newBadge = 'Science Explorer';
    } else if (subject === 'english' && !studentData.badges.includes('Grammar Guru')) {
        studentData.badges.push('Grammar Guru');
        newBadge = 'Grammar Guru';
    }
    
    localStorage.setItem('studentData', JSON.stringify(studentData));
    
    // Show completion message
    await Swal.fire({
        title: 'Lesson Complete! 🎉',
        html: `
            <div class="text-center">
                <i class="fas fa-graduation-cap fa-3x text-success mb-3"></i>
                <h4>Great job!</h4>
                <p>You scored ${score}/${totalQuestions} (${percentage}%)</p>
                <p class="lead text-success">+${earnedPoints} Points Earned!</p>
                ${newBadge ? `<div class="mt-3">
                    <i class="fas fa-medal fa-2x text-warning"></i>
                    <p class="mt-2">🏆 New Badge: <strong>${newBadge}</strong></p>
                </div>` : ''}
            </div>
        `,
        confirmButtonText: 'Continue Learning!',
        confirmButtonColor: '#10b981'
    });
    
    // Mark lesson as completed
    const completedLessons = JSON.parse(localStorage.getItem('completedLessons') || '[]');
    const lessonKey = `${subject}-${lessonType}`;
    if (!completedLessons.includes(lessonKey)) {
        completedLessons.push(lessonKey);
        localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
    }
}

// Show Explanation
async function showExplanation(text) {
    await Swal.fire({
        title: '📚 Learn',
        text: text,
        icon: 'info',
        confirmButtonText: 'Got it!',
        confirmButtonColor: '#6366f1'
    });
}

// Show Example
async function showExample(text) {
    await Swal.fire({
        title: '💡 Example',
        html: `<pre style="text-align: left; font-size: 14px;">${text}</pre>`,
        icon: 'lightbulb',
        confirmButtonText: 'Continue',
        confirmButtonColor: '#f59e0b'
    });
}

// Show Question
async function showQuestion(item, questionNum, totalQuestions) {
    return new Promise((resolve) => {
        Swal.fire({
            title: `Question ${questionNum}/${totalQuestions}`,
            html: `
                <div class="mb-4">
                    <h5>${item.question}</h5>
                </div>
                <div class="d-grid gap-2">
                    ${item.options.map((option, index) => 
                        `<button class="btn btn-outline-primary quiz-option" data-answer="${index}">${option}</button>`
                    ).join('')}
                </div>
            `,
            showConfirmButton: false,
            allowOutsideClick: false,
            didOpen: () => {
                const buttons = document.querySelectorAll('.quiz-option');
                buttons.forEach(btn => {
                    btn.addEventListener('click', async function() {
                        const answer = parseInt(this.dataset.answer);
                        const isCorrect = answer === item.correct;
                        
                        // Disable all buttons
                        buttons.forEach(b => b.disabled = true);
                        
                        if (isCorrect) {
                            this.classList.remove('btn-outline-primary');
                            this.classList.add('btn-success');
                        } else {
                            this.classList.remove('btn-outline-primary');
                            this.classList.add('btn-danger');
                            buttons[item.correct].classList.remove('btn-outline-primary');
                            buttons[item.correct].classList.add('btn-success');
                        }
                        
                        // Show explanation
                        setTimeout(async () => {
                            await Swal.fire({
                                title: isCorrect ? '✅ Correct!' : '❌ Incorrect',
                                text: item.explanation,
                                icon: isCorrect ? 'success' : 'error',
                                confirmButtonText: 'Next',
                                confirmButtonColor: isCorrect ? '#10b981' : '#ef4444'
                            });
                            resolve(isCorrect);
                        }, 1500);
                    });
                });
            }
        });
    });
}

// Complete Quiz Function
async function completeQuiz(subject, quizType) {
    const quizData = {
        subject: subject,
        type: 'quiz',
        quiz: quizType
    };
    
    // Show quiz simulation
    const result = await Swal.fire({
        title: 'Take Quiz',
        text: `Ready to test your knowledge with the ${quizType} quiz?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Take Quiz!',
        cancelButtonText: 'Not ready',
        confirmButtonColor: '#10b981'
    });
    
    if (!result.isConfirmed) return;
    
    // Simulate quiz questions
    await simulateQuiz(subject, quizType);
}

// Quiz Content Database
const quizContent = {
    math: {
        subtraction: [
            { question: "What is 10 - 3?", options: ["6", "7", "8", "9"], correct: 1, explanation: "10 - 3 = 7. Count backwards from 10: 9, 8, 7" },
            { question: "What is 15 - 8?", options: ["6", "7", "8", "9"], correct: 1, explanation: "15 - 8 = 7. Think: 8 + 7 = 15" },
            { question: "What is 20 - 12?", options: ["7", "8", "9", "10"], correct: 1, explanation: "20 - 12 = 8. Think: 12 + 8 = 20" }
        ]
    },
    science: {
        biology: [
            { question: "What do plants need to make food?", options: ["Water only", "Sunlight only", "Sunlight and water", "Soil only"], correct: 2, explanation: "Plants need sunlight and water for photosynthesis to make their own food." },
            { question: "Which part of the plant absorbs water?", options: ["Leaves", "Roots", "Stem", "Flowers"], correct: 1, explanation: "Roots absorb water and nutrients from the soil." },
            { question: "What gas do plants release during photosynthesis?", options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], correct: 2, explanation: "Plants release oxygen as a byproduct of photosynthesis." }
        ]
    },
    english: {
        reading: [
            { question: "What is the main idea of a paragraph?", options: ["The first sentence", "The most important point", "The last sentence", "The longest sentence"], correct: 1, explanation: "The main idea is the most important point or message of the paragraph." },
            { question: "What are context clues?", options: ["Words in bold", "Hints about word meaning", "Questions at the end", "The title"], correct: 1, explanation: "Context clues are hints in the text that help you understand the meaning of unfamiliar words." },
            { question: "What is a synonym?", options: ["Opposite word", "Same meaning word", "Rhyming word", "Longer word"], correct: 1, explanation: "A synonym is a word that has the same or similar meaning as another word." }
        ]
    }
};

// Simulate Quiz Experience
async function simulateQuiz(subject, quizType) {
    const questions = quizContent[subject]?.[quizType];
    if (!questions) {
        showNotification('Quiz content not found!', 'error');
        return;
    }
    
    let score = 0;
    let currentQuestion = 0;
    
    for (const q of questions) {
        const isCorrect = await new Promise((resolve) => {
            Swal.fire({
                title: `Question ${currentQuestion + 1}/${questions.length}`,
                html: `
                    <div class="mb-4">
                        <h5>${q.question}</h5>
                    </div>
                    <div class="d-grid gap-2">
                        ${q.options.map((option, index) => 
                            `<button class="btn btn-outline-primary quiz-option" data-answer="${index}">${option}</button>`
                        ).join('')}
                    </div>
                `,
                showConfirmButton: false,
                allowOutsideClick: false,
                didOpen: () => {
                    const buttons = document.querySelectorAll('.quiz-option');
                    buttons.forEach(btn => {
                        btn.addEventListener('click', async function() {
                            const answer = parseInt(this.dataset.answer);
                            const correct = answer === q.correct;
                            
                            // Disable all buttons
                            buttons.forEach(b => b.disabled = true);
                            
                            if (correct) {
                                this.classList.remove('btn-outline-primary');
                                this.classList.add('btn-success');
                                score++;
                            } else {
                                this.classList.remove('btn-outline-primary');
                                this.classList.add('btn-danger');
                                buttons[q.correct].classList.remove('btn-outline-primary');
                                buttons[q.correct].classList.add('btn-success');
                            }
                            
                            setTimeout(async () => {
                                await Swal.fire({
                                    title: correct ? '✅ Correct!' : '❌ Incorrect',
                                    text: q.explanation,
                                    icon: correct ? 'success' : 'error',
                                    confirmButtonText: 'Next',
                                    confirmButtonColor: correct ? '#10b981' : '#ef4444'
                                });
                                resolve(correct);
                            }, 1500);
                        });
                    });
                }
            });
        });
        
        currentQuestion++;
    }
    
    // Calculate final score
    const percentage = Math.round((score / questions.length) * 100);
    const points = Math.round(percentage * 0.75); // Max 75 points for quiz
    
    const studentData = JSON.parse(localStorage.getItem('studentData') || '{}');
    studentData.points = (studentData.points || 0) + points;
    studentData.badges = studentData.badges || [];
    
    // Check for perfect score badge
    let newBadge = null;
    if (percentage === 100 && !studentData.badges.includes('Perfect Score')) {
        studentData.badges.push('Perfect Score');
        newBadge = 'Perfect Score';
    } else if (score >= 2 && !studentData.badges.includes('Quiz Master')) {
        studentData.badges.push('Quiz Master');
        newBadge = 'Quiz Master';
    }
    
    localStorage.setItem('studentData', JSON.stringify(studentData));
    
    // Show results
    Swal.fire({
        title: 'Quiz Complete! 🎯',
        html: `
            <div class="text-center">
                <i class="fas fa-chart-pie fa-3x text-info mb-3"></i>
                <h4>Your Score: ${score}/${questions.length} (${percentage}%)</h4>
                <p class="lead text-success">+${points} Points Earned!</p>
                ${newBadge ? `<div class="mt-3">
                    <i class="fas fa-medal fa-2x text-warning"></i>
                    <p class="mt-2">🏆 New Badge: <strong>${newBadge}</strong></p>
                </div>` : ''}
            </div>
        `,
        confirmButtonText: 'Continue Learning!',
        confirmButtonColor: '#10b981'
    });
}

// Update Subject Progress
function updateSubjectProgress(subject, increment) {
    // This would typically update progress bars on dashboard
    // For now, just show a notification
    showNotification(`${subject.charAt(0).toUpperCase() + subject.slice(1)} progress updated!`, 'info');
}

// Add Lesson Completion Tracking
function trackLessonCompletion() {
    const completedLessons = JSON.parse(localStorage.getItem('completedLessons') || '[]');
    
    // Mark lessons as completed
    const lessonCards = document.querySelectorAll('.lesson-card');
    lessonCards.forEach(card => {
        const button = card.querySelector('button');
        if (button) {
            const onclick = button.getAttribute('onclick');
            if (completedLessons.includes(onclick)) {
                button.innerHTML = '<i class="fas fa-check me-2"></i>Completed';
                button.classList.remove('btn-primary', 'btn-success');
                button.classList.add('btn-secondary');
                button.disabled = true;
                
                // Add completion badge to card
                const badge = document.createElement('div');
                badge.className = 'position-absolute top-0 end-0 m-2';
                badge.innerHTML = '<i class="fas fa-check-circle text-success fa-lg"></i>';
                card.style.position = 'relative';
                card.appendChild(badge);
            }
        }
    });
}

// Initialize Lessons Page
document.addEventListener('DOMContentLoaded', function() {
    // Add animations to lesson cards
    const lessonCards = document.querySelectorAll('.lesson-card');
    lessonCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in-up');
        }, index * 100);
    });
    
    // Track completed lessons
    trackLessonCompletion();
    
    // Add hover effects
    lessonCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});