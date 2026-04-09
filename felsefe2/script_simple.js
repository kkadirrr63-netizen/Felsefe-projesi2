// Simple Working Version - Basic Features Only

document.addEventListener('DOMContentLoaded', function() {
    console.log('Felsefe Portal loaded!');
    
    // Basic Navigation
    initNavigation();
    
    // Basic Quiz
    initQuiz();
    
    // Basic Modal System
    initModals();
    
    // Basic Search
    initSearch();
});

function initNavigation() {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

function initQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    const questions = [
        {
            question: "Sokrates'in ünlü sözü nedir?",
            options: ["Bilgiyorum ki hiç bilmiyorum", "Düsünüyorum öyleyse varým", "Tanrý öldü"],
            correct: 0
        },
        {
            question: "Platon'un ideal devletinde kimler yönetir?",
            options: ["Askerler", "Filozoflar", "Zenginler"],
            correct: 1
        },
        {
            question: "Aristoteles'in hocasý kimdir?",
            options: ["Sokrates", "Platon", "Descartes"],
            correct: 1
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    
    function showQuiz() {
        if (currentQuestion >= questions.length) {
            showResults();
            return;
        }
        
        const q = questions[currentQuestion];
        quizContainer.innerHTML = `
            <div class="quiz-question">
                <h3>Soru ${currentQuestion + 1}/${questions.length}</h3>
                <p>${q.question}</p>
                <div class="quiz-options">
                    ${q.options.map((opt, i) => `
                        <button class="quiz-option" onclick="answerQuestion(${i})">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    window.answerQuestion = function(index) {
        if (index === questions[currentQuestion].correct) {
            score++;
            alert('Doðru cevap!');
        } else {
            alert('Yanlýþ cevap!');
        }
        currentQuestion++;
        showQuiz();
    };
    
    function showResults() {
        quizContainer.innerHTML = `
            <div class="quiz-results">
                <h3>Quiz Tamamlandý!</h3>
                <p>Skorunuz: ${score}/${questions.length}</p>
                <button class="btn btn-primary" onclick="startQuiz()">Tekrar Oyna</button>
            </div>
        `;
    }
    
    window.startQuiz = function() {
        currentQuestion = 0;
        score = 0;
        showQuiz();
    };
    
    // Initial quiz display
    showQuiz();
}

function initModals() {
    // Simple modal system
    window.showTopicModal = function(topicName) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 10px; max-width: 500px;">
                <h2>${topicName}</h2>
                <p>Bu konu hakkýnda detaylý bilgi yakýnda eklenecek.</p>
                <button onclick="this.closest('div').parentElement.remove()" style="margin-top: 1rem;">Kapat</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    };
    
    // Add click handlers to topic cards
    document.querySelectorAll('.topic-card').forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3')?.textContent;
            if (title) {
                showTopicModal(title);
            }
        });
    });
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchBtn || !searchResults) return;
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    function performSearch() {
        const query = searchInput.value.toLowerCase();
        if (!query) return;
        
        const items = [
            'Sokrates', 'Platon', 'Aristoteles', 'Descartes', 'Kant', 'Nietzsche',
            'Felsefeye Giriþ', 'Bilgi Felsefesi', 'Varlýk Felsefesi', 'Ahlak Felsefesi'
        ];
        
        const results = items.filter(item => item.toLowerCase().includes(query));
        
        if (results.length > 0) {
            searchResults.innerHTML = results.map(item => `<div class="search-result">${item}</div>`).join('');
            searchResults.style.display = 'block';
        } else {
            searchResults.innerHTML = '<div class="search-result">Sonuç bulunamadý</div>';
            searchResults.style.display = 'block';
        }
    }
}

// Basic theme toggle
document.getElementById('themeToggle')?.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const icon = this.querySelector('i');
    if (icon) {
        icon.className = document.body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
    }
});
