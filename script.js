const translations = {
  id: {
    'logo': 'MZ Afif', 'nav.home': 'Home', 'nav.about': 'Tentang', 'nav.skills': 'Keahlian', 'nav.portfolio': 'Portofolio', 'nav.contact': 'Kontak',
    'hero.badge': 'Available for work', 'hero.greeting': 'Halo, Saya', 'hero.name': 'Muttaqi Zakwan Afif', 'hero.btn1': 'Lihat Karya Saya →', 'hero.btn2': 'Hubungi Saya',
    'about.title1': 'Tentang', 'about.title2': 'Saya', 'about.subtitle': 'Kenali lebih dekat siapa saya dan apa yang saya lakukan', 'about.role': 'Web Developer & UI/UX Designer',
    'about.p1': 'Saya adalah mahasiswa Program Studi Informatika Semester 2 yang memiliki minat besar dalam pengembangan web dan teknologi digital. Saat ini saya sedang mempelajari HTML, CSS, JavaScript, dasar-dasar Python, serta konsep UI/UX untuk membangun website yang responsif dan mudah digunakan.',
    'about.p2': 'Saya senang mempelajari teknologi baru dan terus mengembangkan kemampuan melalui proyek perkuliahan maupun latihan mandiri. Bagi saya, setiap proyek adalah kesempatan untuk meningkatkan keterampilan, berpikir kreatif, dan menghasilkan solusi digital yang bermanfaat. Saya berkomitmen untuk terus belajar dan berkembang sebagai calon web developer yang profesional.',
    'about.tag1': '🎨 Creative', 'about.tag2': '💻 Problem Solver', 'about.tag3': '🚀 Fast Learner', 'about.tag4': '🤝 Team Player',
    'skills.title1': 'Keahlian', 'skills.title2': 'Saya', 'skills.subtitle': 'Teknologi dan tools yang saya kuasai',
    'skills.s1.title': 'HTML', 'skills.s2.title': 'JavaScript', 'skills.s3.title': 'Python', 'skills.s4.title': 'UI/UX',
    'portfolio.title1': 'Portofolio', 'portfolio.title2': 'Saya', 'portfolio.subtitle': 'Beberapa karya terbaik yang telah saya kerjakan', 'portfolio.filter.all': 'Semua',
    'contact.title1': 'Hubungi', 'contact.title2': 'Saya', 'contact.subtitle': 'Punya proyek menarik? Mari kita berdiskusi!', 'contact.whatsapp.label': 'WhatsApp',
    'footer.text': '© 2026 Muttaqi Zakwan Afif | Dibuat dengan ❤️ dan ☕',
    'typing': ['Web Developer 💻', 'UI/UX Designer 🎨', 'Freelancer 🚀', 'Problem Solver 💡']
  },
  en: {
    'logo': 'MZ Afif', 'nav.home': 'Home', 'nav.about': 'About', 'nav.skills': 'Skills', 'nav.portfolio': 'Portfolio', 'nav.contact': 'Contact',
    'hero.badge': 'Available for work', 'hero.greeting': 'Hello, I\'m', 'hero.name': 'Muttaqi Zakwan Afif', 'hero.btn1': 'View My Work →', 'hero.btn2': 'Contact Me',
    'about.title1': 'About', 'about.title2': 'Me', 'about.subtitle': 'Get to know me better and what I do', 'about.role': 'Web Developer & UI/UX Designer',
    'about.p1': 'I am a 2nd-semester Informatics student with a strong interest in web development and digital technology. Currently, I am learning HTML, CSS, JavaScript, Python basics, and UI/UX concepts to build responsive and user-friendly websites.',
    'about.p2': 'I enjoy learning new technologies and continuously developing my skills through academic projects and self-study. For me, every project is an opportunity to improve my skills, think creatively, and produce useful digital solutions. I am committed to continuously learning and growing as a future professional web developer.',
    'about.tag1': '🎨 Creative', 'about.tag2': '💻 Problem Solver', 'about.tag3': '🚀 Fast Learner', 'about.tag4': '🤝 Team Player',
    'skills.title1': 'My', 'skills.title2': 'Skills', 'skills.subtitle': 'Technologies and tools I master',
    'skills.s1.title': 'HTML', 'skills.s2.title': 'JavaScript', 'skills.s3.title': 'Python', 'skills.s4.title': 'UI/UX',
    'portfolio.title1': 'My', 'portfolio.title2': 'Portfolio', 'portfolio.subtitle': 'Some of my best works', 'portfolio.filter.all': 'All',
    'contact.title1': 'Contact', 'contact.title2': 'Me', 'contact.subtitle': 'Have an interesting project? Let\'s discuss!', 'contact.whatsapp.label': 'WhatsApp',
    'footer.text': '© 2026 Muttaqi Zakwan Afif | Made with ❤️ and ☕',
    'typing': ['Web Developer 💻', 'UI/UX Designer 🎨', 'Freelancer 🚀', 'Problem Solver 💡']
  }
};

let currentLang = localStorage.getItem('lang') || 'id';
let currentTheme = localStorage.getItem('theme') || 'dark';

function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function applyTheme(theme) {
  const themeBtn = document.getElementById('themeBtn');
  if (theme === 'light') {
    document.body.setAttribute('data-theme', 'light');
    themeBtn.textContent = '☀️';
  } else {
    document.body.removeAttribute('data-theme');
    themeBtn.textContent = '🌙';
  }
  localStorage.setItem('theme', theme);
  currentTheme = theme;
}

function toggleTheme() { applyTheme(currentTheme === 'dark' ? 'light' : 'dark'); }

function applyLang(lang) {
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.documentElement.lang = lang;
  document.getElementById('langBtn').textContent = lang === 'id' ? '🇩 ID' : '🇬 EN';
  restartTyping();
  localStorage.setItem('lang', lang);
  currentLang = lang;
}

function toggleLang() { applyLang(currentLang === 'id' ? 'en' : 'id'); }

window.addEventListener('load', function() {
  setTimeout(function() { document.getElementById('preloader').classList.add('hidden'); }, 500);
  applyTheme(currentTheme);
});

(function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 15 + 's';
    p.style.animationDuration = (10 + Math.random() * 10) + 's';
    p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
    container.appendChild(p);
  }
})();

function toggleMenu() { document.getElementById('navLinks').classList.toggle('active'); }
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() { document.getElementById('navLinks').classList.remove('active'); });
});

let typingTimer, i = 0, j = 0, menghapus = false;
function getCurrentTypingTexts() { return translations[currentLang].typing; }
function mengetik() {
  const el = document.getElementById('typing');
  const teks = getCurrentTypingTexts();
  if (!menghapus && j <= teks[i].length) {
    el.textContent = teks[i].substring(0, j++);
    typingTimer = setTimeout(mengetik, 100);
  } else if (menghapus && j >= 0) {
    el.textContent = teks[i].substring(0, j--);
    typingTimer = setTimeout(mengetik, 50);
  } else {
    menghapus = !menghapus;
    if (!menghapus) i = (i + 1) % teks.length;
    typingTimer = setTimeout(mengetik, 500);
  }
}
function restartTyping() {
  clearTimeout(typingTimer);
  i = 0; j = 0; menghapus = false;
  document.getElementById('typing').textContent = '';
  mengetik();
}
mengetik();

window.addEventListener('scroll', function() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scrollProgress').style.width = ((scrollY / docHeight) * 100) + '%';
  const nav = document.getElementById('navbar');
  if (scrollY > 50) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  const btn = document.getElementById('backToTop');
  if (scrollY > 500) btn.classList.add('show'); else btn.classList.remove('show');
  document.querySelectorAll('.reveal').forEach(function(el) {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
  });
});

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

document.querySelectorAll('.filter-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(function(card) {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeUp 0.5s ease';
      } else { card.style.display = 'none'; }
    });
  });
});

applyTheme(currentTheme);
applyLang(currentLang);
window.dispatchEvent(new Event('scroll'));