// Global JavaScript for QuizMaster

// Simple form validation for login and other forms
document.addEventListener('DOMContentLoaded', function() {
    // Validate login form
    const loginForm = document.querySelector('form[action*="login"]');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            const username = document.getElementById('username');
            const password = document.getElementById('password');
            if (!username || !username.value.trim()) {
                alert('Please enter a username.');
                e.preventDefault();
                return;
            }
            if (!password || !password.value.trim()) {
                alert('Please enter a password.');
                e.preventDefault();
                return;
            }
        });
    }

    // Add fade-in animation to cards on page load
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-fade-in');
    });

    // Progress bar animation for quizzes (if on quiz page)
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        // This will be controlled by page-specific JS (e.g., in take_quiz.html)
        progressBar.style.width = '0%';
    }

    // Dynamic question addition for quiz creation (if on create_quiz page)
    const addQuestionBtn = document.getElementById('addQuestion');
    if (addQuestionBtn) {
        let questionCount = 1;
        addQuestionBtn.addEventListener('click', function() {
            questionCount++;
            const container = document.getElementById('questionsContainer');
            const newBlock = document.createElement('div');
            newBlock.className = 'question-block animate-fade-in';
            newBlock.innerHTML = `
                <h5>Question ${questionCount}</h5>
                <input type="text" class="form-control mb-2" name="questions[${questionCount-1}][text]" placeholder="Question text" required>
                <select class="form-select mb-2" name="questions[${questionCount-1}][type]">
                    <option value="MC">Multiple Choice</option>
                    <option value="TF">True/False</option>
                    <option value="OE">Open Ended</option>
                </select>
                <input type="text" class="form-control mb-2" name="questions[${questionCount-1}][options]" placeholder="Options (comma-separated for MC)">
                <input type="text" class="form-control mb-2" name="questions[${questionCount-1}][answer]" placeholder="Correct Answer" required>
            `;
            container.appendChild(newBlock);
        });
    }

    // Quiz navigation (if on take_quiz page)
    const questions = document.querySelectorAll('.question');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    if (questions.length > 0 && prevBtn && nextBtn && submitBtn) {
        let currentIndex = 0;
        function showQuestion(index) {
            questions.forEach((q, i) => q.style.display = i === index ? 'block' : 'none');
            if (progressBar) {
                progressBar.style.width = `${((index + 1) / questions.length) * 100}%`;
            }
            prevBtn.style.display = index > 0 ? 'inline-block' : 'none';
            nextBtn.style.display = index < questions.length - 1 ? 'inline-block' : 'none';
            submitBtn.style.display = index === questions.length - 1 ? 'inline-block' : 'none';
        }
        showQuestion(currentIndex);
        nextBtn.addEventListener('click', () => {
            if (currentIndex < questions.length - 1) {
                currentIndex++;
                showQuestion(currentIndex);
            }
        });
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                showQuestion(currentIndex);
            }
        });
    }

    // General alert for form submissions (optional enhancement)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            // You can add loading spinners or confirmations here
            console.log('Form submitted');
        });
    });
});