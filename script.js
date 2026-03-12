// ===== 1. إعدادات الترجمة (Translations) =====
const translations = {
    ar: {
        brand: "لوفينج هومز",
        "nav-home": "الرئيسية",
        "nav-housing": "🏠 الإقامة",
        "nav-grooming": "🛁 الاستحمام",
        "nav-training": "🎓 التدريب",
        "nav-nutrition": "🍗 التغذية",
        "nav-activities": "🎾 الأنشطة",
        "nav-medical": "⚕️ الطب البيطري",
        "nav-contact": "📞 اتصل بنا",
        "nav-gallery": "🖼️ المعرض",
        "gallery-desc": "لقطات مميزة لحيواناتنا الأليفة",
        // --- إضافة ترجمة نصوص المعرض هنا ---
        "gallery_img1": "لعب ومرح في الحديقة 🎾",
        "gallery_img2": "جلسات العناية والاسترخاء 🛁",
        "gallery_vid3": "فيديو: لحظاتنا اللطيفة 🐾",
        bot_response: "شكراً لرسالتك! سيقوم أحد موظفينا بالرد عليك قريباً جداً. 🐶"
    },
    en: {
        brand: "Loving Homes",
        "nav-home": "Home",
        "nav-housing": "🏠 Housing",
        "nav-grooming": "🛁 Grooming",
        "nav-training": "🎓 Training",
        "nav-nutrition": "🍗 Nutrition",
        "nav-activities": "🎾 Activities",
        "nav-medical": "⚕️ Veterinary",
        "nav-contact": "📞 Contact Us",
        "nav-gallery": "🖼️ Gallery",
        "gallery-desc": "Special moments of our pets",
        // --- إضافة ترجمة نصوص المعرض هنا ---
        "gallery_img1": "Fun and play in the park 🎾",
        "gallery_img2": "Grooming and relaxation 🛁",
        "gallery_vid3": "Video: Our cute moments 🐾",
        bot_response: "Thanks for your message! Our team will get back to you very soon. 🐶"
    }
};

// ===== 2. منطق اللغة (Language Logic) =====
const langToggle = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('lang') || 'ar';

function updateLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    if (langToggle) langToggle.textContent = lang === 'ar' ? 'EN' : 'العربية';
    localStorage.setItem('lang', lang);
}

updateLanguage(currentLang);

if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage(currentLang);
    });
}

// ===== 3. الوضع الداكن (Dark Mode) =====
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// ===== 4. التحكم بحجم الخط (Font Size) =====
const increaseFontBtn = document.getElementById('increase-font');
const decreaseFontBtn = document.getElementById('decrease-font');

if (increaseFontBtn) {
    increaseFontBtn.addEventListener('click', () => {
        const currentSize = parseFloat(window.getComputedStyle(body).fontSize);
        body.style.fontSize = (currentSize + 2) + 'px';
    });
}

if (decreaseFontBtn) {
    decreaseFontBtn.addEventListener('click', () => {
        const currentSize = parseFloat(window.getComputedStyle(body).fontSize);
        if (currentSize > 12) {
            body.style.fontSize = (currentSize - 2) + 'px';
        }
    });
}

// ===== 5. الأنيميشن وتشغيل الفيديوهات (النسخة المطورة) =====
const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');

        if (entry.isIntersecting) {
            // 1. أنيميشن الظهور للكارت
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // 2. تشغيل الفيديو بأمان
            if (video) {
                video.muted = true; // التأكيد برمجياً أنه صامت لضمان عمل الـ Autoplay
                video.play().catch(error => {
                    console.log("التحقق من تشغيل الفيديو:", error);
                });
            }
        } else {
            // 3. إيقاف الفيديو عند الخروج من الشاشة لتوفير البطارية
            if (video) {
                video.pause();
            }
        }
    });
}, observerOptions);

// تفعيل المراقب
document.querySelectorAll('.media-card, .gallery-item').forEach(el => {
    // إعدادات البداية (قبل الظهور)
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// تفعيل الأنيميشن والمراقب للكروت
document.querySelectorAll('.media-card, .gallery-item, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// ===== 6. منطق البوت (Chatbot) =====
// (بقي كما هو في كودك الأصلي...)
const chatBtn = document.getElementById('chat-toggle-btn');
const chatContainer = document.getElementById('chat-bot');
const closeChat = document.getElementById('close-chat');
const sendChat = document.getElementById('send-chat');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

if (chatBtn && chatContainer) {
    chatBtn.addEventListener('click', () => {
        const isVisible = chatContainer.style.display === 'flex';
        chatContainer.style.display = isVisible ? 'none' : 'flex';
    });

    if (closeChat) closeChat.onclick = () => chatContainer.style.display = 'none';

    const handleBotMessage = () => {
        const text = userInput.value.trim();
        if (!text) return;

        const userDiv = document.createElement('div');
        userDiv.className = 'user-msg';
        userDiv.textContent = text;
        chatBox.appendChild(userDiv);
        userInput.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;

        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'bot-msg';
            botDiv.textContent = translations[currentLang].bot_response;
            chatBox.appendChild(botDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }, 1000);
    };

    if (sendChat) sendChat.onclick = handleBotMessage;
    if (userInput) {
        userInput.onkeypress = (e) => { if (e.key === 'Enter') handleBotMessage(); };
    }
}