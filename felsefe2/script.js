// Felsefe Portalı - Ana Script

// =====================
// DARK MODE
// =====================
(function() {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
})();

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTheme();
    initModal();
    initQuiz();
    initTimeline();
    initSearch();
    initChatbot();
    initBookmarks();
    initSocialShare();
    initProgressTracker();
    initContactForm();
    initScrollEffects();
});

// =====================
// NAVİGASYON
// =====================
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        // Menü linkine tıklayınca kapat
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Navbar scroll efekti
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    });
}

// =====================
// TEMA (GECE MODU)
// =====================
function initTheme() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    // Kaydedilmiş temayı uygula
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fas fa-sun';
    }

    btn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = this.querySelector('i');
        const isDark = document.body.classList.contains('dark-mode');
        if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('darkMode', isDark);
    });
}

// =====================
// DETAYLAR MODALİ
// =====================
const topicData = {
    'Felsefeye Giriş': {
        desc: 'Felsefenin ne olduğunu, amacını, konusunu ve diğer bilimlerle ilişkisini inceler.',
        points: ['Felsefenin tanımı ve kapsamı', 'Felsefe ile bilim arasındaki fark', 'Temel felsefi sorular', 'Felsefenin önemi ve işlevi']
    },
    'Bilgi Felsefesi': {
        desc: 'Bilginin ne olduğunu, kaynaklarını, sınırlarını ve doğruluğunu araştırır.',
        points: ['Bilgi kavramı ve türleri', 'Rasyonalizm ve empirizm', 'Doğruluk kriterleri', 'Şüphecilik akımı']
    },
    'Varlık Felsefesi': {
        desc: 'Varlığın doğasını, madde-form ilişkisini ve nedensellik ilkelerini ele alır.',
        points: ['Varlık kavramı (ontoloji)', 'Maddi ve manevi varlıklar', 'Madde ve form ilişkisi', 'Nedensellik ilkeleri']
    },
    'Mantık': {
        desc: 'Doğru düşünmenin kurallarını inceler. Kavramlar, yargılar ve kıyaslar ele alınır.',
        points: ['Mantığın tanımı ve önemi', 'Kavramlar ve yargılar', 'Tümdengelim ve tümevarım', 'Doğru ve yanlış akıl yürütme']
    },
    'Ahlak Felsefesi': {
        desc: 'İyi ve kötünün ne olduğunu, ahlaki sorumluluğu ve erdem etiğini araştırır.',
        points: ['Ahlak ve etik kavramları', 'İyi ve kötü nedir?', 'Ahlaki sorumluluk', 'Erdem etiği ve ödev etiği']
    },
    'Siyaset Felsefesi': {
        desc: 'Devlet, egemenlik, adalet, demokrasi ve hak-özgürlük kavramlarını felsefi açıdan inceler.',
        points: ['Devlet ve egemenlik', 'Adalet ve hukuk', 'Demokrasi anlayışları', 'Hak ve özgürlükler']
    },
    'Estetik': {
        desc: 'Güzellik, sanat ve estetik yargı kavramlarını ele alır.',
        points: ['Güzellik kavramı', 'Estetik yargı nedir?', 'Sanat türleri', 'Sanat ve toplum ilişkisi']
    },
    'Din Felsefesi': {
        desc: 'Din ve felsefe ilişkisini, Tanrı kanıtlarını ve inanç-akıl ilişkisini araştırır.',
        points: ['Din ve felsefe ilişkisi', 'Tanrı\'nın varlığına dair kanıtlar', 'İnanç ve akıl', 'Dini deneyim']
    },
    'Bilgi ve Doğruluk': {
        desc: 'Bilgi kavramı, doğruluk kriterleri ve inanç ile bilgi arasındaki fark ele alınır.',
        points: ['Bilgi kavramı', 'Doğruluk kriterleri', 'İnanç ile bilgi farkı', 'Şüphecilik']
    },
    'İnsan ve Toplum': {
        desc: 'İnsan doğası, birey-toplum ilişkisi, kültür ve medeniyet kavramları incelenir.',
        points: ['İnsan doğası', 'Birey ve toplum', 'Kültür ve medeniyet', 'Toplumsal değerler']
    },
    'Ahlak ve Değerler': {
        desc: 'Ahlak kavramı, değerler hiyerarşisi ve ahlaki karar verme süreçleri ele alınır.',
        points: ['Ahlak kavramı', 'Değerler hiyerarşisi', 'İyi ve kötü ayrımı', 'Ahlaki kararlar']
    },
    'Felsefe Tarihi': {
        desc: 'Antik Yunan\'dan modern döneme felsefenin tarihsel gelişimi incelenir.',
        points: ['Felsefenin doğuşu', 'Antik dönem felsefesi', 'Orta Çağ felsefesi', 'Modern ve çağdaş felsefe']
    },
    'Bilim Felsefesi': {
        desc: 'Bilimin doğası, bilimsel yöntem ve teknoloji etiği ele alınır.',
        points: ['Bilimin doğası', 'Bilimsel yöntem', 'Bilim felsefesi problemleri', 'Teknoloji ve etik']
    },
    'Dil Felsefesi': {
        desc: 'Dilin doğası, anlam, gösterim ve dil-düşünce ilişkisi araştırılır.',
        points: ['Dilin doğası', 'Anlam ve gösterim', 'Dil ve düşünce ilişkisi', 'İletişim felsefesi']
    },
    'Estetik ve Sanat': {
        desc: 'Güzellik kavramı, sanatın doğası ve estetik yargı felsefi açıdan incelenir.',
        points: ['Güzellik kavramı', 'Sanatın doğası', 'Estetik yargı', 'Sanat ve toplum']
    },
    'Algı Felsefesi': {
        desc: 'Algı teorileri, bilinç ve gerçeklik algısı ele alınır.',
        points: ['Algı teorileri', 'Mahiyet ve görünüm', 'Bilinç ve algı', 'Gerçeklik algısı']
    },
    'Felsefede Bilim': {
        desc: 'Felsefe-bilim ilişkisi, bilimsel devrimler ve post-modern bilim anlayışı incelenir.',
        points: ['Felsefe ve bilim ilişkisi', 'Bilimsel devrimler', 'Post-modern bilim', 'Bilim etikleri']
    }
};

function initModal() {
    const modal = document.getElementById('topicModal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeModal());
    }
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function closeModal() {
    const modal = document.getElementById('topicModal');
    if (modal) modal.style.display = 'none';
}

window.showTopicModal = function(topicName) {
    const modal = document.getElementById('topicModal');
    if (!modal) return;

    const data = topicData[topicName];
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');

    if (title) title.textContent = topicName;
    if (body) {
        if (data) {
            body.innerHTML = `
                <p>${data.desc}</p>
                <h3>Temel Konular</h3>
                <ul>${data.points.map(p => `<li>${p}</li>`).join('')}</ul>
            `;
        } else {
            body.innerHTML = '<p>Bu konu hakkında detaylı bilgi yakında eklenecektir.</p>';
        }
    }
    modal.style.display = 'block';
};

// =====================
// QUİZ
// =====================
const quizQuestions = {
    easy: [
        { q: "Sokrates'in ünlü sözü nedir?", opts: ["Bilmediğimi biliyorum", "Düşünüyorum öyleyse varım", "Tanrı öldü", "İnsan sosyal bir hayvandır"], correct: 0 },
        { q: "Platon'un ideal devletinde kimler yönetir?", opts: ["Askerler", "Filozoflar", "Zenginler", "Rahipler"], correct: 1 },
        { q: "Aristoteles'in hocası kimdir?", opts: ["Sokrates", "Platon", "Descartes", "Kant"], correct: 1 },
        { q: "Descartes'ın ünlü sözü nedir?", opts: ["Tanrı öldü", "Bilmediğimi biliyorum", "Düşünüyorum öyleyse varım", "İnsan ölümlüdür"], correct: 2 },
        { q: "Nietzsche'nin ünlü iddiası nedir?", opts: ["Tanrı öldü", "Düşünüyorum varım", "Bilgi güçtür", "İnsan iyidir"], correct: 0 }
    ],
    medium: [
        { q: "Kant'ın ahlak felsefesindeki temel kavram nedir?", opts: ["Faydacılık", "Kategorik İmperatif", "Erdem", "Sözleşme"], correct: 1 },
        { q: "Platon'un idealar teorisine göre gerçek nedir?", opts: ["Duyularla algılanan dünya", "İdealar dünyası", "Maddi varlıklar", "Tanrı'nın iradesi"], correct: 1 },
        { q: "Empirizme göre bilginin kaynağı nedir?", opts: ["Akıl", "Deneyim", "Sezgi", "Tanrı"], correct: 1 },
        { q: "Rasyonalizme göre bilginin kaynağı nedir?", opts: ["Deneyim", "Duyular", "Akıl", "Gelenek"], correct: 2 },
        { q: "Ontoloji neyi inceler?", opts: ["Bilgiyi", "Varlığı", "Ahlakı", "Güzelliği"], correct: 1 }
    ],
    hard: [
        { q: "Hegel'in diyalektik yönteminin üç aşaması nedir?", opts: ["Tez-Antitez-Sentez", "Analiz-Sentez-Değerlendirme", "Gözlem-Deney-Sonuç", "Soru-Cevap-Tartışma"], correct: 0 },
        { q: "Fenomenoloji akımının kurucusu kimdir?", opts: ["Heidegger", "Sartre", "Husserl", "Merleau-Ponty"], correct: 2 },
        { q: "Wittgenstein'ın 'dil oyunları' kavramı hangi eserine aittir?", opts: ["Tractatus", "Felsefi Soruşturmalar", "Mantık Felsefesi", "Kesinlik Üzerine"], correct: 1 },
        { q: "Varoluşçuluğa göre 'varoluş özden önce gelir' ne anlama gelir?", opts: ["İnsan doğası sabittir", "İnsan kendi özünü yaratır", "Tanrı insanı yaratmıştır", "Madde önce gelir"], correct: 1 },
        { q: "Popper'ın bilim felsefesindeki temel kavramı nedir?", opts: ["Doğrulanabilirlik", "Yanlışlanabilirlik", "Tümevarım", "Paradigma"], correct: 1 }
    ]
};

let quizState = { level: 'easy', current: 0, score: 0, answered: false, questions: [] };

function initQuiz() {
    const levelBtns = document.querySelectorAll('.level-btn');
    levelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            levelBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            quizState.level = this.dataset.level;
            resetQuiz();
        });
    });
    resetQuiz();
}

function resetQuiz() {
    quizState.current = 0;
    quizState.score = 0;
    quizState.answered = false;
    quizState.questions = [...quizQuestions[quizState.level]];
    updateQuizProgress();
    renderQuestion();
}

function updateQuizProgress() {
    const total = quizState.questions.length;
    const current = quizState.current + 1;
    const pct = ((quizState.current) / total) * 100;

    const fill = document.getElementById('quizProgress');
    const curEl = document.getElementById('currentQuestion');
    const totEl = document.getElementById('totalQuestions');

    if (fill) fill.style.width = pct + '%';
    if (curEl) curEl.textContent = Math.min(current, total);
    if (totEl) totEl.textContent = total;
}

function renderQuestion() {
    const container = document.getElementById('quizContent');
    const result = document.getElementById('quizResult');
    const nextBtn = document.getElementById('nextQuestion');
    const finishBtn = document.getElementById('finishQuiz');

    if (!container) return;
    if (result) result.style.display = 'none';

    const q = quizState.questions[quizState.current];
    if (!q) return;

    quizState.answered = false;

    container.innerHTML = `
        <div class="quiz-question">
            <h4>Soru ${quizState.current + 1}: ${q.q}</h4>
            <div class="quiz-options">
                ${q.opts.map((opt, i) => `
                    <label>
                        <input type="radio" name="quizOpt" value="${i}">
                        <span>${opt}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `;

    const isLast = quizState.current === quizState.questions.length - 1;
    if (nextBtn) nextBtn.style.display = isLast ? 'none' : 'inline-flex';
    if (finishBtn) finishBtn.style.display = isLast ? 'inline-flex' : 'none';
}

window.nextQuestion = function() {
    const selected = document.querySelector('input[name="quizOpt"]:checked');
    const result = document.getElementById('quizResult');

    if (!selected) {
        if (result) { result.textContent = 'Lütfen bir seçenek işaretleyin.'; result.className = 'quiz-result info'; result.style.display = 'block'; }
        return;
    }

    const correct = quizState.questions[quizState.current].correct;
    if (parseInt(selected.value) === correct) {
        quizState.score++;
        if (result) { result.textContent = '✓ Doğru!'; result.className = 'quiz-result success'; result.style.display = 'block'; }
    } else {
        const correctText = quizState.questions[quizState.current].opts[correct];
        if (result) { result.textContent = `✗ Yanlış. Doğru cevap: ${correctText}`; result.className = 'quiz-result'; result.style.cssText = 'display:block;background:#e74c3c;color:white;padding:1rem;border-radius:10px;margin-top:1rem;'; }
    }

    setTimeout(() => {
        quizState.current++;
        updateQuizProgress();
        renderQuestion();
    }, 1200);
};

window.prevQuestion = function() {
    if (quizState.current > 0) {
        quizState.current--;
        updateQuizProgress();
        renderQuestion();
    }
};

window.finishQuiz = function() {
    const selected = document.querySelector('input[name="quizOpt"]:checked');
    if (selected) {
        const correct = quizState.questions[quizState.current].correct;
        if (parseInt(selected.value) === correct) quizState.score++;
    }

    const container = document.getElementById('quizContent');
    const nextBtn = document.getElementById('nextQuestion');
    const finishBtn = document.getElementById('finishQuiz');
    const result = document.getElementById('quizResult');
    const total = quizState.questions.length;
    const pct = Math.round((quizState.score / total) * 100);

    if (nextBtn) nextBtn.style.display = 'none';
    if (finishBtn) finishBtn.style.display = 'none';
    if (result) result.style.display = 'none';

    if (container) {
        container.innerHTML = `
            <div style="text-align:center;padding:2rem;color:white;">
                <h3 style="font-size:2rem;margin-bottom:1rem;">Quiz Tamamlandı! 🎉</h3>
                <p style="font-size:1.5rem;margin-bottom:0.5rem;">Skorunuz: <strong>${quizState.score}/${total}</strong></p>
                <p style="font-size:1.2rem;margin-bottom:2rem;">Başarı oranı: <strong>${pct}%</strong></p>
                <button class="btn btn-primary" onclick="resetQuiz()">Tekrar Oyna</button>
            </div>
        `;
    }

    const fill = document.getElementById('quizProgress');
    if (fill) fill.style.width = '100%';
};

// =====================
// ZAMANÇİZELGESİ
// =====================
const timelineDetails = {
    'ancient-greek': { title: 'Antik Yunan Dönemi', content: 'M.Ö 600-200 yılları arasında Sokrates, Platon ve Aristoteles gibi büyük filozofların yaşadığı dönem. Felsefenin temelleri bu dönemde atılmıştır.' },
    'hellenistic': { title: 'Helenistik Dönem', content: 'M.Ö 300 - M.S 200 yılları arasında Stoacılık ve Epikürcülük gibi akımların geliştiği dönem. Mutluluk ve erdem üzerine yoğunlaşılmıştır.' },
    'medieval': { title: 'Orta Çağ', content: 'M.S 400-1400 yılları arasında Augustinus ve Thomas Aquinas\'ın öne çıktığı dönem. Din ve felsefe ilişkisi bu dönemin temel sorusudur.' },
    'enlightenment': { title: 'Aydınlanma Çağı', content: '1600-1800 yılları arasında Descartes, Locke ve Kant\'ın yaşadığı dönem. Akıl ve bilim ön plana çıkmıştır.' },
    'modern': { title: 'Modern Dönem', content: '1800-1900 yılları arasında Hegel, Nietzsche ve Marx\'ın etkili olduğu dönem. Tarih, güç ve toplum felsefenin merkezine girmiştir.' },
    'contemporary': { title: 'Çağdaş Dönem', content: '1900\'den günümüze Sartre, Foucault ve Derrida gibi düşünürlerin şekillendirdiği dönem. Varoluşçuluk, yapısalcılık ve post-modernizm öne çıkmıştır.' }
};

function initTimeline() {
    const playBtn = document.getElementById('playTimeline');
    const pauseBtn = document.getElementById('pauseTimeline');
    let playing = false;
    let playInterval = null;

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            playing = true;
            playBtn.style.display = 'none';
            if (pauseBtn) pauseBtn.style.display = 'inline-flex';
            let i = 0;
            const items = document.querySelectorAll('.timeline-item');
            items.forEach(item => item.classList.remove('visible'));
            playInterval = setInterval(() => {
                if (i < items.length) {
                    items[i].classList.add('visible');
                    i++;
                } else {
                    clearInterval(playInterval);
                    playing = false;
                    if (playBtn) playBtn.style.display = 'inline-flex';
                    if (pauseBtn) pauseBtn.style.display = 'none';
                }
            }, 600);
        });
    }

    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            clearInterval(playInterval);
            playing = false;
            pauseBtn.style.display = 'none';
            if (playBtn) playBtn.style.display = 'inline-flex';
        });
    }

    // Scroll ile görünür yap
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));
}

window.showTimelineDetail = function(key) {
    const data = timelineDetails[key];
    if (!data) return;
    const modal = document.getElementById('topicModal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    if (title) title.textContent = data.title;
    if (body) body.innerHTML = `<p>${data.content}</p>`;
    if (modal) modal.style.display = 'block';
};

window.zoomTimeline = function(dir) {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    const current = parseFloat(container.style.fontSize) || 1;
    container.style.fontSize = (dir === 'in' ? Math.min(current + 0.1, 1.5) : Math.max(current - 0.1, 0.7)) + 'rem';
};

// =====================
// ARAMA
// =====================
function initSearch() {
    const input = document.getElementById('searchInput');
    const btn = document.getElementById('searchBtn');
    const results = document.getElementById('searchResults');
    if (!input || !results) return;

    const items = [
        { title: 'Sokrates', desc: 'Antik Yunan filozofu, M.Ö 470-399' },
        { title: 'Platon', desc: 'İdealar teorisi, M.Ö 427-347' },
        { title: 'Aristoteles', desc: 'Mantık ve etik, M.Ö 384-322' },
        { title: 'Descartes', desc: 'Rasyonalizm, 1596-1650' },
        { title: 'Kant', desc: 'Kategorik imperatif, 1724-1804' },
        { title: 'Nietzsche', desc: 'Varoluşçuluk, 1844-1900' },
        { title: 'Felsefeye Giriş', desc: '9. ve 10. Sınıf konusu' },
        { title: 'Bilgi Felsefesi', desc: '10. Sınıf konusu' },
        { title: 'Ahlak Felsefesi', desc: '11. Sınıf konusu' },
        { title: 'Siyaset Felsefesi', desc: '11. Sınıf konusu' },
        { title: 'Felsefe Tarihi', desc: '12. Sınıf konusu' },
        { title: 'Bilim Felsefesi', desc: '12. Sınıf konusu' }
    ];

    function doSearch() {
        const q = input.value.toLowerCase().trim();
        if (!q) { results.style.display = 'none'; return; }
        const found = items.filter(i => i.title.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
        if (found.length) {
            results.innerHTML = found.map(i => `
                <div class="search-result-item" onclick="document.getElementById('searchResults').style.display='none'">
                    <div class="search-result-title">${i.title}</div>
                    <div class="search-result-desc">${i.desc}</div>
                </div>
            `).join('');
            results.style.display = 'block';
        } else {
            results.innerHTML = '<div class="search-result-item"><div class="search-result-desc">Sonuç bulunamadı</div></div>';
            results.style.display = 'block';
        }
    }

    if (btn) btn.addEventListener('click', doSearch);
    input.addEventListener('keyup', (e) => { if (e.key === 'Enter') doSearch(); else if (e.key === 'Escape') results.style.display = 'none'; });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search-container')) results.style.display = 'none'; });
}

// =====================
// CHATBOT
// =====================
function initChatbot() {
    const container = document.getElementById('chatbotContainer');
    const toggle = document.getElementById('chatToggle');
    const header = container ? container.querySelector('.chatbot-header') : null;
    const sendBtn = document.getElementById('chatSend');
    const input = document.getElementById('chatInput');

    if (!container) return;

    if (header) {
        header.addEventListener('click', () => container.classList.toggle('expanded'));
    }

    const responses = {
        'sokrates': 'Sokrates (M.Ö 470-399), Antik Yunan\'ın en önemli filozoflarından biridir. "Bilmediğimi biliyorum" sözüyle tanınır.',
        'platon': 'Platon (M.Ö 427-347), Sokrates\'in öğrencisidir. İdealar teorisi ve ideal devlet anlayışıyla tanınır.',
        'aristoteles': 'Aristoteles (M.Ö 384-322), Platon\'un öğrencisidir. Mantık, etik ve metafizik alanlarında çığır açmıştır.',
        'kant': 'Immanuel Kant (1724-1804), Alman idealizmin kurucusudur. Kategorik imperatif kavramıyla ahlak felsefesine katkı sağlamıştır.',
        'nietzsche': 'Friedrich Nietzsche (1844-1900), "Tanrı öldü" iddiasıyla tanınır. Übermensch ve güç istenci kavramlarını geliştirmiştir.',
        'felsefe': 'Felsefe, varlık, bilgi, değer ve akıl üzerine sistematik düşünme etkinliğidir. Antik Yunan\'da doğmuştur.',
        'ahlak': 'Ahlak felsefesi (etik), iyi ve kötünün ne olduğunu, ahlaki sorumluluğu ve erdem kavramını araştırır.',
        'bilgi': 'Bilgi felsefesi (epistemoloji), bilginin ne olduğunu, kaynaklarını ve sınırlarını araştırır.'
    };

    function sendMessage() {
        if (!input || !input.value.trim()) return;
        const msg = input.value.trim();
        input.value = '';
        addMessage(msg, 'user');

        setTimeout(() => {
            const lower = msg.toLowerCase();
            let reply = 'Bu konuda daha fazla bilgi için ders notlarınızı incelemenizi öneririm. Başka bir sorunuz var mı?';
            for (const [key, val] of Object.entries(responses)) {
                if (lower.includes(key)) { reply = val; break; }
            }
            addMessage(reply, 'bot');
        }, 600);
    }

    function addMessage(text, type) {
        const msgs = document.getElementById('chatMessages');
        if (!msgs) return;
        const div = document.createElement('div');
        div.className = type === 'user' ? 'user-message' : 'bot-message';
        div.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
        msgs.appendChild(div);
        msgs.scrollTop = msgs.scrollHeight;
    }

    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (input) input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
}

// =====================
// YER İMLERİ
// =====================
function initBookmarks() {
    const toggle = document.getElementById('bookmarkToggle');
    const panel = document.getElementById('bookmarkPanel');
    const list = document.getElementById('bookmarkList');
    const countEl = toggle ? toggle.querySelector('.bookmark-count') : null;

    if (!toggle) return;

    let bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');

    function render() {
        if (!list) return;
        if (bookmarks.length === 0) {
            list.innerHTML = '<p class="no-bookmarks">Henüz favori eklenmedi</p>';
        } else {
            list.innerHTML = bookmarks.map((b, i) => `
                <div class="bookmark-item">
                    <span>${b}</span>
                    <button onclick="removeBookmark(${i})" style="background:none;border:none;color:#e74c3c;cursor:pointer;font-size:1.2rem;">×</button>
                </div>
            `).join('');
        }
        if (countEl) countEl.textContent = bookmarks.length;
    }

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (panel) panel.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.bookmark-system') && panel) panel.classList.remove('show');
    });

    // Konu kartlarına yer imi butonu ekle
    document.querySelectorAll('.topic-card').forEach(card => {
        const h3 = card.querySelector('h3');
        if (!h3) return;
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="fas fa-bookmark"></i>';
        btn.title = 'Favorilere ekle';
        btn.style.cssText = 'background:none;border:none;color:#667eea;cursor:pointer;font-size:1rem;margin-left:auto;';
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const name = h3.textContent;
            if (!bookmarks.includes(name)) {
                bookmarks.push(name);
                localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
                render();
                btn.style.color = '#ffd700';
            }
        });
        const header = card.querySelector('.topic-header');
        if (header) header.appendChild(btn);
    });

    window.removeBookmark = function(i) {
        bookmarks.splice(i, 1);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        render();
    };

    render();
}

// =====================
// SOSYAL PAYLAŞIM
// =====================
function initSocialShare() {
    // Butonlar HTML'de onclick ile tanımlı
}

window.shareToSocial = function(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Felsefe Portalı - Kapsamlı felsefe eğitim platformu');
    const urls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
    };
    if (urls[platform]) window.open(urls[platform], '_blank', 'width=600,height=400');
};

window.exportToPDF = function() {
    window.print();
};

// =====================
// İLERLEME TAKİBİ
// =====================
function initProgressTracker() {
    const toggle = document.getElementById('progressToggle');
    const tracker = document.querySelector('.progress-tracker');

    if (toggle && tracker) {
        toggle.addEventListener('click', () => tracker.classList.toggle('expanded'));
        const header = tracker.querySelector('.progress-header');
        if (header) header.addEventListener('click', () => tracker.classList.toggle('expanded'));
    }
}

// =====================
// İLETİŞİM FORMU
// =====================
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            btn.textContent = 'Gönderildi ✓';
            btn.style.background = '#27ae60';
            setTimeout(() => {
                btn.textContent = 'Gönder';
                btn.style.background = '';
                form.reset();
            }, 3000);
        }
    });
}

// =====================
// SCROLL EFEKTLERİ
// =====================
function initScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .topic-card, .philosopher-card, .resource-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}
