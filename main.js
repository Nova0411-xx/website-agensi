// ========================
// Main JavaScript File
// ========================

// DOM Elements
const preloader = document.querySelector('.preloader');
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const statNumbers = document.querySelectorAll('.stat-number');
const skillProgressBars = document.querySelectorAll('.skill-progress');
const heroSection = document.querySelector('.hero');
const sections = document.querySelectorAll('section');
const darkModeToggle = null; // Will create dynamically

// Audio Player Elements
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const togglePlayer = document.getElementById('togglePlayer');
const audioPlayerContainer = document.getElementById('audioPlayerContainer');
const audioFab = document.getElementById('audioFab');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const musicStatus = document.getElementById('musicStatus');

// ========================
// Preloader
// ========================
function hidePreloader() {
    preloader.classList.add('fade-out');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
}

window.addEventListener('load', hidePreloader);

// ========================
// Mobile Navigation Toggle
// ========================
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.querySelector('i').classList.toggle('fa-bars');
    navToggle.querySelector('i').classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.querySelector('i').classList.add('fa-bars');
        navToggle.querySelector('i').classList.remove('fa-times');
    });
});

// ========================
// Navbar Scroll Effect
// ========================
function updateNavbar() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTopBtn.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        backToTopBtn.classList.remove('show');
    }
}

window.addEventListener('scroll', updateNavbar);

// ========================
// Back to Top Button
// ========================
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================
// Smooth Scroll for Nav Links
// ========================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================
// Counter Animation
// ========================
function animateCounters() {
    statNumbers.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// ========================
// Skill Bars Animation
// ========================
function animateSkillBars() {
    skillProgressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

// ========================
// Scroll Animation Handler
// ========================
let counterAnimated = false;
let skillBarsAnimated = false;

function handleScrollAnimations() {
    const triggerBottom = window.innerHeight * 0.8;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
    
    // Animate counters when about section is visible
    const aboutSection = document.getElementById('tentang');
    const aboutTop = aboutSection.getBoundingClientRect().top;
    
    if (!counterAnimated && aboutTop < triggerBottom) {
        animateCounters();
        counterAnimated = true;
    }
    
    // Animate skill bars when skills section is visible
    const skillsSection = document.getElementById('kemampuan');
    const skillsTop = skillsSection.getBoundingClientRect().top;
    
    if (!skillBarsAnimated && skillsTop < triggerBottom) {
        animateSkillBars();
        skillBarsAnimated = true;
    }
}

// ========================
// Project Filter Functionality
// ========================
function filterProjects(category) {
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        filterProjects(filterValue);
    });
});

// ========================
// Form Validation
// ========================
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    // Name validation
    if (name.value.trim().length < 2) {
        showError(name, 'Nama harus minimal 2 karakter');
        isValid = false;
    } else {
        showSuccess(name);
    }
    
    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        showError(email, 'Masukkan email yang valid');
        isValid = false;
    } else {
        showSuccess(email);
    }
    
    // Subject validation
    if (subject.value.trim().length < 5) {
        showError(subject, 'Subjek harus minimal 5 karakter');
        isValid = false;
    } else {
        showSuccess(subject);
    }
    
    // Message validation
    if (message.value.trim().length < 10) {
        showError(message, 'Pesan harus minimal 10 karakter');
        isValid = false;
    } else {
        showSuccess(message);
    }
    
    return isValid;
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message') || document.createElement('span');
    
    error.className = 'error-message';
    error.style.color = '#e74c3c';
    error.style.fontSize = '1.2rem';
    error.style.marginTop = '0.5rem';
    error.style.display = 'block';
    error.textContent = message;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(error);
    }
    
    input.style.borderColor = '#e74c3c';
}

function showSuccess(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message');
    
    if (error) {
        error.remove();
    }
    
    input.style.borderColor = '#3498db';
}

// Real-time validation
contactForm.addEventListener('input', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        validateForm();
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
            submitBtn.style.background = '#2ecc71';
            
            // Reset form
            contactForm.reset();
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 2000);
    }
});

// ========================
// Dark Mode Toggle
// ========================
function createDarkModeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'dark-mode-toggle';
    toggle.innerHTML = '<i class="fas fa-moon"></i>';
    toggle.setAttribute('aria-label', 'Toggle dark mode');
    toggle.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #3498db, #2c3e50);
        border: none;
        color: white;
        font-size: 1.6rem;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(toggle);
    
    // Check for saved preference
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        toggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', isDark);
    });
}

// Initialize dark mode toggle after DOM is ready
document.addEventListener('DOMContentLoaded', createDarkModeToggle);

// ========================
// Keyboard Shortcuts
// ========================
document.addEventListener('keydown', (e) => {
    // Ctrl + D or Cmd + D for dark mode toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        const toggleBtn = document.querySelector('.dark-mode-toggle');
        if (toggleBtn) toggleBtn.click();
    }
    
    // Ctrl + H for home
    if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        document.querySelector('#beranda').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Ctrl + K for skills
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('#kemampuan').scrollIntoView({ behavior: 'smooth' });
    }
});

// ========================
// Interactive Mouse Effects
// ========================
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Parallax effect for hero shapes
    const shapes = document.querySelectorAll('.floating-shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.02;
        const x = (mouseX - window.innerWidth / 2) * speed;
        const y = (mouseY - window.innerHeight / 2) * speed;
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ========================
// Typing Effect for Hero Title
// ========================
function typeEffect(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========================
// Add fadeInUp animation to CSS
// ========================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    section.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .dark-mode-toggle:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 16px rgba(0,0,0,0.3);
    }
    
    .dark-mode-toggle:active {
        transform: scale(0.95);
    }
`;
document.head.appendChild(style);

// ========================
// Intersection Observer for Sections
// ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ========================
// Initialize Scroll Animations
// ========================
window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

// ========================
// Add Particle Background (Optional)
// ========================
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    `;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${Math.random() > 0.5 ? '#3498db' : '#2c3e50'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.2};
            animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
}

// ========================
// Project Card Click Effect
// ========================
projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.project-link')) {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });
});

// ========================
// Procedural ambient music (no external audio files required)
// ========================
let audioContext = null;
let masterGain = null;
let musicNodes = [];
let isAudioPlaying = false;
let isMusicMuted = false;
const savedMusicVolume = localStorage.getItem('musicVolume');
let audioVolume = savedMusicVolume === null ? 0.24 : Number(savedMusicVolume);
if (!Number.isFinite(audioVolume)) audioVolume = 0.24;
audioVolume = Math.min(1, Math.max(0, audioVolume));

function initAudioPlayer() {
    volumeSlider.value = Math.round(audioVolume * 100);
    updateVolumeLabel();
    audioFab.classList.add('show');
}

function makeAmbientMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
        musicStatus.textContent = 'Audio tidak didukung';
        return false;
    }
    if (!audioContext) {
        audioContext = new AudioContextClass();
        masterGain = audioContext.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioContext.destination);

        // Slow, warm chord pad with gentle overtones.
        const chordSets = [
            [130.81, 164.81, 196.00, 261.63],
            [110.00, 146.83, 174.61, 220.00],
            [87.31, 130.81, 164.81, 196.00],
            [98.00, 146.83, 174.61, 233.08]
        ];
        chordSets.forEach((chord, chordIndex) => chord.forEach((frequency, noteIndex) => {
            const oscillator = audioContext.createOscillator();
            const voiceGain = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            oscillator.type = noteIndex === 0 ? 'sine' : 'triangle';
            oscillator.frequency.value = frequency;
            oscillator.detune.value = (noteIndex - 1.5) * 3;
            filter.type = 'lowpass';
            filter.frequency.value = 700 + noteIndex * 180;
            voiceGain.gain.value = 0.0001;
            oscillator.connect(filter);
            filter.connect(voiceGain);
            voiceGain.connect(masterGain);
            oscillator.start();
            musicNodes.push({ oscillator, voiceGain, chordIndex, noteIndex });
        }));
        scheduleAmbientChords();
    }
    return true;
}

function scheduleAmbientChords() {
    if (!audioContext || !isAudioPlaying) return;
    const now = audioContext.currentTime;
    const chordIndex = Math.floor(Date.now() / 16000) % 4;
    musicNodes.forEach(({ voiceGain, chordIndex: voiceChord }) => {
        const target = voiceChord === chordIndex ? 0.12 : 0.0001;
        voiceGain.gain.cancelScheduledValues(now);
        voiceGain.gain.setTargetAtTime(target, now, 1.8);
    });
    window.setTimeout(scheduleAmbientChords, 8000);
}

async function togglePlayPause() {
    if (!isAudioPlaying) {
        if (!makeAmbientMusic()) return;
        await audioContext.resume();
        isAudioPlaying = true;
        scheduleAmbientChords();
        musicStatus.textContent = 'Sedang diputar';
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        audioFab.classList.add('playing');
        masterGain.gain.cancelScheduledValues(audioContext.currentTime);
        masterGain.gain.setTargetAtTime(isMusicMuted ? 0 : audioVolume * 0.22, audioContext.currentTime, 0.5);
    } else {
        isAudioPlaying = false;
        musicStatus.textContent = 'Dijeda';
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        audioFab.classList.remove('playing');
        masterGain.gain.cancelScheduledValues(audioContext.currentTime);
        masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.35);
    }
    playPauseBtn.setAttribute('aria-label', isAudioPlaying ? 'Jeda musik ambient' : 'Putar musik ambient');
}

function updateVolumeLabel() {
    const percent = Math.round(audioVolume * 100);
    volumeValue.textContent = `${percent}%`;
    volumeSlider.style.setProperty('--volume-level', `${percent}%`);
}

function setVolume(value) {
    audioVolume = Math.min(1, Math.max(0, Number(value) / 100));
    localStorage.setItem('musicVolume', audioVolume);
    updateVolumeLabel();
    if (masterGain && isAudioPlaying && !isMusicMuted) {
        masterGain.gain.setTargetAtTime(audioVolume * 0.22, audioContext.currentTime, 0.12);
    }
}

function toggleMute() {
    isMusicMuted = !isMusicMuted;
    muteBtn.innerHTML = isMusicMuted ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
    muteBtn.setAttribute('aria-label', isMusicMuted ? 'Nyalakan suara musik' : 'Bisukan musik');
    if (masterGain && isAudioPlaying) {
        masterGain.gain.setTargetAtTime(isMusicMuted ? 0 : audioVolume * 0.22, audioContext.currentTime, 0.12);
    }
}

// Update player visibility
function showAudioPlayer() {
    audioPlayerContainer.classList.add('show');
    audioFab.classList.add('active');
    audioFab.classList.remove('show');
}

// Hide player
function hideAudioPlayer() {
    audioPlayerContainer.classList.remove('show');
    audioFab.classList.remove('active');
    audioFab.classList.add('show');
}

// Toggle player via FAB
function toggleAudioPlayer() {
    if (audioPlayerContainer.classList.contains('show')) {
        hideAudioPlayer();
    } else {
        showAudioPlayer();
    }
}

// ========================
// Project quick view and saved likes
// ========================
const projectModal = document.getElementById('projectModal');
const projectModalClose = projectModal.querySelector('.project-modal-close');
const modalProjectImage = document.getElementById('modalProjectImage');
const modalProjectTitle = document.getElementById('modalProjectTitle');
const modalProjectDescription = document.getElementById('modalProjectDescription');
const modalProjectCategory = document.getElementById('modalProjectCategory');
const modalProjectTech = document.getElementById('modalProjectTech');
const modalLikeButton = document.getElementById('modalLikeButton');
let activeProjectKey = '';

function updateProjectLike() {
    const likedProjects = JSON.parse(localStorage.getItem('likedProjects') || '[]');
    const isLiked = likedProjects.includes(activeProjectKey);
    modalLikeButton.classList.toggle('liked', isLiked);
    modalLikeButton.innerHTML = isLiked
        ? '<i class="fas fa-heart"></i> <span>Disukai</span>'
        : '<i class="far fa-heart"></i> <span>Suka projek ini</span>';
}

function openProjectModal(card) {
    const image = card.querySelector('.project-image img');
    const title = card.querySelector('.project-title')?.textContent.trim() || 'Projek';
    const description = card.querySelector('.project-desc')?.textContent.trim() || '';
    const category = card.dataset.category || 'web';
    const categoryLabels = { web: 'Website', mobile: 'Aplikasi Mobile', design: 'Desain' };
    activeProjectKey = title;
    modalProjectImage.src = image?.src || '';
    modalProjectImage.alt = image?.alt || title;
    modalProjectTitle.textContent = title;
    modalProjectDescription.textContent = description;
    modalProjectCategory.textContent = categoryLabels[category] || category;
    modalProjectTech.innerHTML = [...card.querySelectorAll('.tech-tag')]
        .map(tag => `<span class="tech-tag">${tag.textContent}</span>`).join('');
    updateProjectLike();
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    projectModalClose.focus();
}

function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

projectCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Lihat detail ${card.querySelector('.project-title')?.textContent.trim() || 'projek'}`);
    card.addEventListener('click', (event) => {
        const link = event.target.closest('.project-link');
        if (link) {
            event.preventDefault();
            if (link.querySelector('.fa-eye')) openProjectModal(card);
            return;
        }
        openProjectModal(card);
    });
    card.addEventListener('keydown', (event) => {
        if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
            event.preventDefault();
            openProjectModal(card);
        }
    });
});

projectModalClose.addEventListener('click', closeProjectModal);
projectModal.querySelector('[data-close-modal]').addEventListener('click', closeProjectModal);
modalLikeButton.addEventListener('click', () => {
    const likedProjects = JSON.parse(localStorage.getItem('likedProjects') || '[]');
    const nextLikes = likedProjects.includes(activeProjectKey)
        ? likedProjects.filter(title => title !== activeProjectKey)
        : [...likedProjects, activeProjectKey];
    localStorage.setItem('likedProjects', JSON.stringify(nextLikes));
    updateProjectLike();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal.classList.contains('open')) closeProjectModal();
});

volumeSlider.addEventListener('input', () => setVolume(volumeSlider.value));

// ========================
// Add Visual Effects (Ripple, Press, Lift)
// ========================
function addVisualEffects() {
    // Add ripple effect to interactive elements
    const rippleElements = [
        'button', '.nav-link', '.filter-btn', '.audio-btn', '.audio-fab',
        '.project-card', '.skill-card', '.project-link', '.social-link',
        '.footer-links a', '.footer-services a', '.footer-brand',
        '.play-pause', '.mute', '.toggle-player', '.progress-bar',
        '.newsletter-form button', '.newsletter-form input', '.back-to-top',
        '.dark-mode-toggle'
    ];
    
    rippleElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('ripple-effect');
        });
    });
    
    // Add press effect to buttons
    const pressElements = [
        'button', '.nav-link', '.filter-btn', '.audio-btn', '.audio-fab',
        '.play-pause', '.mute', '.toggle-player', '.newsletter-form button',
        '.back-to-top', '.dark-mode-toggle'
    ];
    
    pressElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('press-effect');
        });
    });
    
    // Add lift effect to cards
    const liftElements = [
        '.project-card', '.skill-card', '.stat-number'
    ];
    
    liftElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('lift-effect');
        });
    });
    
    // Add button press effect to buttons
    const buttonPressElements = [
        'button', '.nav-link', '.filter-btn', '.audio-btn', '.audio-fab',
        '.play-pause', '.mute', '.toggle-player', '.newsletter-form button',
        '.back-to-top', '.dark-mode-toggle'
    ];
    
    buttonPressElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('button-press');
        });
    });
}

// ========================
// Initialize everything after DOM loads
// ========================
document.addEventListener('DOMContentLoaded', () => {
    initAudioPlayer();
    handleScrollAnimations();
    addVisualEffects();
    
    // Create particles after a short delay
    setTimeout(createParticles, 100);
    
    console.log('🚀 Website loaded successfully!');
    console.log('Keyboard shortcuts:');
    console.log('  Ctrl+D - Toggle dark mode');
    console.log('  Ctrl+H - Scroll to home');
    console.log('  Ctrl+K - Scroll to skills');
    console.log('  Music controls: Bottom-right corner');
    console.log('  🎵 Musik ambient: Pemutar di kanan bawah');
    console.log('  ✨ Visual effects: Ripple, press, lift animations');
});

// Event listeners for audio controls
playPauseBtn.addEventListener('click', togglePlayPause);
muteBtn.addEventListener('click', toggleMute);
togglePlayer.addEventListener('click', hideAudioPlayer);
audioFab.addEventListener('click', toggleAudioPlayer);

// Optional: Auto-show player on first interaction (comment out if not desired)
/*
document.addEventListener('click', () => {
    if (!audioPlayerContainer.classList.contains('show')) {
        showAudioPlayer();
        setTimeout(hideAudioPlayer, 5000); // Hide after 5 seconds
    }
}, { once: true });
*/
