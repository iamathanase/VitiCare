/* ============================================
   QUIZ PAGE - VITICARE
   Interactive knowledge quiz
   ============================================ */

const QuizApp = {
    questions: [
        {
            question: "What percentage of the world's population has vitiligo?",
            options: ["0.1-0.5%", "1-2%", "5-10%", "10-15%"],
            correct: 1,
            explanation: "Vitiligo affects approximately 1-2% of the global population, which translates to about 70 million people worldwide."
        },
        {
            question: "Is vitiligo contagious?",
            options: ["Yes, through touch", "Yes, through air", "No, it's not contagious", "Only in children"],
            correct: 2,
            explanation: "Vitiligo is absolutely not contagious. You cannot catch it from touching, being near, or sharing items with someone who has it."
        },
        {
            question: "What causes the white patches in vitiligo?",
            options: ["Fungal infection", "Loss of melanocytes", "Sun damage", "Allergic reaction"],
            correct: 1,
            explanation: "Vitiligo occurs when melanocytes (the cells that produce melanin/skin pigment) are destroyed or stop functioning, resulting in white patches."
        },
        {
            question: "Can vitiligo affect people of all ethnicities?",
            options: ["Only dark-skinned people", "Only light-skinned people", "Yes, all ethnicities equally", "Only certain races"],
            correct: 2,
            explanation: "Vitiligo affects people of all ethnicities equally. It's more visible on darker skin tones, but occurs at the same rate across all populations."
        },
        {
            question: "What type of condition is vitiligo classified as?",
            options: ["Infectious disease", "Autoimmune condition", "Genetic mutation only", "Nutritional deficiency"],
            correct: 1,
            explanation: "Vitiligo is classified as an autoimmune condition where the immune system mistakenly attacks the body's own melanocytes."
        },
        {
            question: "At what age can vitiligo first appear?",
            options: ["Only in childhood", "Only after age 40", "Any age", "Only during puberty"],
            correct: 2,
            explanation: "Vitiligo can appear at any age, though it often develops before age 30. About half of people develop it before age 20."
        },
        {
            question: "Is vitiligo life-threatening?",
            options: ["Yes, always", "Sometimes", "No, it's not dangerous", "Only if untreated"],
            correct: 2,
            explanation: "Vitiligo is not life-threatening or medically dangerous. It's a cosmetic condition that doesn't affect physical health, though it may impact emotional wellbeing."
        },
        {
            question: "What is the most important skincare advice for people with vitiligo?",
            options: ["Avoid all sunlight", "Use sun protection", "Apply bleaching cream", "Scrub affected areas"],
            correct: 1,
            explanation: "Sun protection is essential because depigmented skin lacks melanin's natural UV protection and can burn more easily. SPF 30+ is recommended."
        },
        {
            question: "Can diet cure vitiligo?",
            options: ["Yes, certain foods cure it", "Yes, avoiding certain foods cures it", "No, but nutrition supports overall health", "Only vegetarian diets help"],
            correct: 2,
            explanation: "No diet can cure vitiligo. However, a balanced, nutritious diet supports overall immune health and wellbeing alongside medical treatment."
        },
        {
            question: "When is World Vitiligo Day celebrated?",
            options: ["January 1st", "June 25th", "October 31st", "December 25th"],
            correct: 1,
            explanation: "World Vitiligo Day is celebrated on June 25th each year to raise awareness about vitiligo and support those living with the condition."
        }
    ],

    currentQuestion: 0,
    score: 0,
    answers: [],

    init() {
        this.bindEvents();
    },

    bindEvents() {
        document.getElementById('start-quiz')?.addEventListener('click', () => this.startQuiz());
        document.getElementById('next-question')?.addEventListener('click', () => this.nextQuestion());
        document.getElementById('retake-quiz')?.addEventListener('click', () => this.resetQuiz());
        
        // Share buttons
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.shareResults(e.currentTarget.dataset.platform));
        });
    },

    startQuiz() {
        document.getElementById('quiz-start').style.display = 'none';
        document.getElementById('quiz-questions').style.display = 'block';
        this.showQuestion();
    },

    showQuestion() {
        const question = this.questions[this.currentQuestion];
        const progressPercent = ((this.currentQuestion + 1) / this.questions.length) * 100;
        
        document.getElementById('progress-fill').style.width = `${progressPercent}%`;
        document.getElementById('progress-text').textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        document.getElementById('question-text').textContent = question.question;
        
        const optionsContainer = document.getElementById('quiz-options');
        const letters = ['A', 'B', 'C', 'D'];
        
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <button class="quiz-option" data-index="${index}">
                <span class="quiz-option-letter">${letters[index]}</span>
                <span class="quiz-option-text">${option}</span>
            </button>
        `).join('');

        // Bind option click events
        optionsContainer.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectAnswer(parseInt(e.currentTarget.dataset.index)));
        });

        document.getElementById('quiz-feedback').style.display = 'none';
    },

    selectAnswer(index) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = index === question.correct;
        const options = document.querySelectorAll('.quiz-option');
        
        // Disable all options
        options.forEach(opt => opt.classList.add('disabled'));
        
        // Mark selected and correct answers
        options[index].classList.add(isCorrect ? 'correct' : 'incorrect');
        if (!isCorrect) {
            options[question.correct].classList.add('correct');
        }

        // Update score
        if (isCorrect) this.score++;
        this.answers.push({ question: this.currentQuestion, selected: index, correct: isCorrect });

        // Show feedback
        this.showFeedback(isCorrect, question.explanation);
    },

    showFeedback(isCorrect, explanation) {
        const feedback = document.getElementById('quiz-feedback');
        const icon = document.getElementById('feedback-icon');
        const text = document.getElementById('feedback-text');
        const explanationEl = document.getElementById('feedback-explanation');
        const nextBtn = document.getElementById('next-question');

        icon.className = `feedback-icon ${isCorrect ? 'correct' : 'incorrect'}`;
        icon.innerHTML = isCorrect 
            ? '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            : '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
        
        text.textContent = isCorrect ? 'Correct!' : 'Not quite right';
        explanationEl.textContent = explanation;
        nextBtn.textContent = this.currentQuestion === this.questions.length - 1 ? 'See Results' : 'Next Question';
        
        feedback.style.display = 'block';
    },

    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion >= this.questions.length) {
            this.showResults();
        } else {
            this.showQuestion();
        }
    },

    showResults() {
        document.getElementById('quiz-questions').style.display = 'none';
        document.getElementById('quiz-results').style.display = 'block';

        const percentage = (this.score / this.questions.length) * 100;
        let title, message, badgeClass;

        if (percentage >= 80) {
            title = 'Excellent!';
            message = "You're a vitiligo awareness champion! Share your knowledge with others.";
            badgeClass = 'gold';
        } else if (percentage >= 60) {
            title = 'Great Job!';
            message = "You have a solid understanding of vitiligo. Keep learning!";
            badgeClass = 'silver';
        } else {
            title = 'Good Start!';
            message = "There's more to learn about vitiligo. Check out our resources!";
            badgeClass = 'bronze';
        }

        document.getElementById('results-title').textContent = title;
        document.getElementById('results-score').textContent = `You scored ${this.score} out of ${this.questions.length}`;
        document.getElementById('results-message').textContent = message;
        document.getElementById('results-badge').className = `results-badge ${badgeClass}`;

        // Breakdown
        const incorrect = this.questions.length - this.score;
        document.getElementById('results-breakdown').innerHTML = `
            <div class="breakdown-item">
                <span class="breakdown-number correct">${this.score}</span>
                <span class="breakdown-label">Correct</span>
            </div>
            <div class="breakdown-item">
                <span class="breakdown-number incorrect">${incorrect}</span>
                <span class="breakdown-label">Incorrect</span>
            </div>
        `;
    },

    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        
        document.getElementById('quiz-results').style.display = 'none';
        document.getElementById('quiz-start').style.display = 'block';
    },

    shareResults(platform) {
        const text = `I scored ${this.score}/${this.questions.length} on VITICARE vitiligo quiz! Test your knowledge too.`;
        const url = window.location.href;

        switch (platform) {
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'copy':
                navigator.clipboard.writeText(`${text} ${url}`).then(() => {
                    if (window.Toast) {
                        Toast.show('Link copied to clipboard!', 'success');
                    }
                });
                break;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    QuizApp.init();
});