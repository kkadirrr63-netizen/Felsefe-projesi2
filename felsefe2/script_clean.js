// Clean and Simple JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Felsefe Portal loaded!');
    
    // Basic Navigation
    initNavigation();
    
    // Basic Quiz
    initQuiz();
    
    // Modal System
    initModal();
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
        },
        {
            question: "Descartes'ýn ünlü sözü nedir?",
            options: ["Bilgiyorum ki hiç bilmiyorum", "Düsünüyorum öyleyse varým", "Tanrý öldü"],
            correct: 1
        },
        {
            question: "Kant'ýn felsefesi hangi akýma aittir?",
            options: ["Ýdealizm", "Eleþtirel felsefe", "Pragmatizm"],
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
        const percentage = Math.round((score / questions.length) * 100);
        quizContainer.innerHTML = `
            <div class="quiz-results">
                <h3>Quiz Tamamlandý!</h3>
                <p>Skorunuz: ${score}/${questions.length} (${percentage}%)</p>
                <button class="btn btn-primary" onclick="startQuiz()">Tekrar Oyna</button>
            </div>
        `;
    }
    
    window.startQuiz = function() {
        currentQuestion = 0;
        score = 0;
        showQuiz();
    };
}

function initModal() {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) return;
    
    window.showModal = function(topicName) {
        const content = getTopicContent(topicName);
        
        modalTitle.textContent = topicName;
        modalBody.innerHTML = `
            <p><strong>Açýklama:</strong> ${content.description}</p>
            <p><strong>Ýçerik:</strong> ${content.content}</p>
            <p><strong>Önemi:</strong> ${content.importance}</p>
        `;
        
        modal.classList.add('show');
    };
    
    window.closeModal = function() {
        modal.classList.remove('show');
    };
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

function getTopicContent(topicName) {
    const topics = {
        'Felsefeye Giriþ': {
            description: 'Felsefe, insanýn varlýk, bilgi, deðer ve akýl üzerine yaptýðý sistematik sorgulamadýr.',
            content: 'Felsefe kelimesi Yunanca "philo" (sevmek) ve "sophia" (bilgelik) kelimelerinin birleþiminden oluþur. Felsefe, temel sorular sorma ve mantýksal düþünme yoluyla gerçeði arama sanatýdýr.',
            importance: 'Felsefe, düþünce becerilerini geliþtirir ve hayata farklý bakýþ açýlarý sunar.'
        },
        'Bilgi Felsefesi': {
            description: 'Bilginin doðasýný, kökenini ve sýnýrlarýný inceleyen felsefe dalýdýr.',
            content: 'Bilgi felsefesi, "Bilgi nedir?", "Nasýl biliriz?", "Bilginin sýnýrlarý nelerdir?" gibi temel sorularý inceler.',
            importance: 'Bilginin doðasýný anlamak, bilimsel düþünce ve eleþtirel yaklaþým için önemlidir.'
        },
        'Varlýk Felsefesi': {
            description: 'Varlýðýn doðasýný, temelini ve yapýlarýný inceleyen felsefe dalýdýr.',
            content: 'Varlýk felsefesi (metafizik), "Varlýk nedir?", "Gerçeklik nedir?", "Tanrý var mýdýr?" gibi sorularý inceler.',
            importance: 'Varlýðýn temel yapýsýný anlamak, dünya görüþümüzü þekillendirir.'
        },
        'Ahlak Felsefesi': {
            description: 'Ýyi ve kötü, doðru ve yanlýþ kavramlarýný inceleyen felsefe dalýdýr.',
            content: 'Ahlak felsefesi, "Neyi yapmalýyýz?", "Ýyi nedir?", "Ahlaki yargýlar nasýl yapýlýr?" gibi sorularý inceler.',
            importance: 'Ahlaki deðerleri anlamak, toplumsal yaþam ve kiþisel geliþim için gereklidir.'
        },
        'Mantýk': {
            description: 'Doðru düþünme ve argümanlama kurallarýný inceleyen felsefe dalýdýr.',
            content: 'Mantýk, "Doðru argüman nedir?", "Geçerli çýkarým nasýl yapýlýr?", "Mantýksal hatalar" gibi konularý inceler.',
            importance: 'Mantýk, doðru düþünme ve akýl yürütme becerilerini geliþtirir.'
        },
        'Siyaset Felsefesi': {
            description: 'Devlet, yönetim ve adalet gibi siyasi kavramlarý inceleyen felsefe dalýdýr.',
            content: 'Siyaset felsefesi, "Ýdeal devlet nasýl olmalýdýr?", "Adalet nedir?", "Yönetim formlarý" gibi sorularý inceler.',
            importance: 'Siyasi düþünce, toplumsal düzen ve yönetim anlayýþý için önemlidir.'
        },
        'Estetik': {
            description: 'Sanat, güzellik ve tatmin doðasýný inceleyen felsefe dalýdýr.',
            content: 'Estetik, "Güzellik nedir?", "Sanat nedir?", "Tatmin nesnel mi yoksa öznel mi?" gibi sorularý inceler.',
            importance: 'Sanat ve güzellik anlayýþý, kültürel ve duygusal geliþim için önemlidir.'
        },
        'Din Felsefesi': {
            description: 'Din, inanç ve tanrý kavramlarýný felsefi açýdan inceleyen daldýr.',
            content: 'Din felsefesi, "Tanrý var mýdýr?", "Din nedir?", "Ýnanç ve akýl iliþkisi" gibi sorularý inceler.',
            importance: 'Dini inançlarýn felsefi temellerini anlamak, inanç ve akýl dengesi için önemlidir.'
        },
        'Ýnsan ve Toplum': {
            description: 'Ýnsan doðasýný ve toplumsal yaþamý inceleyen felsefe dalýdýr.',
            content: 'Ýnsan ve toplum felsefesi, "Ýnsan nedir?", "Toplum nedir?", "Birey ve toplum iliþkisi" gibi sorularý inceler.',
            importance: 'Toplumsal yaþamý ve kimlik oluþumuzu anlamak için önemlidir.'
        },
        'Ahlak ve Deðerler': {
            description: 'Ahlaki deðerlerin doðasýný ve önemini inceleyen felsefe dalýdýr.',
            content: 'Ahlak ve deðerler felsefesi, "Deðer nedir?", "Ahlaki deðerler nasýl oluþur?", "Deðer yargýlarý" gibi sorularý inceler.',
            importance: 'Deðer sistemi, ahlaki kararlar ve yaþam biçimi için önemlidir.'
        },
        'Bilgi ve Doðruluk': {
            description: 'Bilginin doðruluk kriterlerini ve sýnýrlarýný inceleyen felsefe dalýdýr.',
            content: 'Bilgi ve doðruluk felsefesi, "Doðru nedir?", "Doðruluk nasýl anlaþýlýr?", "Þüphecilik" gibi sorularý inceler.',
            importance: 'Doðru bilgiye ulaþmak ve eleþtirel düþünme için önemlidir.'
        },
        'Felsefe Tarihi': {
            description: 'Felsefenin tarihsel geliþimini ve dönümlerini inceleyen felsefe dalýdýr.',
            content: 'Felsefe tarihi, Antik Yunan\'dan modern felsefeye uzanan felsefi geliþimi inceler.',
            importance: 'Felsefi gelenekleri anlamak ve modern düþünce için önemlidir.'
        },
        'Bilim Felsefesi': {
            description: 'Bilimin doðasýný, yöntemini ve felsefi temellerini inceleyen felsefe dalýdýr.',
            content: 'Bilim felsefesi, "Bilim nedir?", "Bilimsel yöntem", "Bilim ve felsefe iliþkisi" gibi sorularý inceler.',
            importance: 'Bilimsel düþünce ve modern dünya anlayýþý için önemlidir.'
        },
        'Dil Felsefesi': {
            description: 'Dilin doðasýný ve düþünce ile iliþkisini inceleyen felsefe dalýdýr.',
            content: 'Dil felsefesi, "Dil nedir?", "Anlam nedir?", "Dil ve düþünce iliþkisi" gibi sorularý inceler.',
            importance: 'Dil ve düþünce iliþkisini anlamak, iletiþim ve anlaþ için önemlidir.'
        }
    };
    
    return topics[topicName] || {
        description: 'Bu konu hakkýnda detaylý bilgi yakýnda eklenecek.',
        content: 'Konu içeriði hazýrlanýyor...',
        importance: 'Bu konunun felsefe eðitimindeki önemi yakýnda açýklanacak.'
    };
}
