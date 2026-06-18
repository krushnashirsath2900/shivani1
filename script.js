/* =============================================
   SHIVANI WEDS VAISHNAV — Wedding Website Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 1500);
    });
    // Fallback: hide preloader after 4s even if load event doesn't fire
    setTimeout(() => {
        preloader.classList.add('loaded');
    }, 4000);

    // ========== HERO PARTICLES ==========
    createParticles();

    // ========== NAVIGATION ==========
    initNavigation();

    // ========== COUNTDOWN ==========
    initCountdown();

    // ========== SCROLL ANIMATIONS ==========
    initScrollAnimations();

    // ========== GALLERY LIGHTBOX ==========
    initLightbox();

    // ========== BLESSINGS FORM ==========
    initBlessingsForm();

    // ========== MUSIC TOGGLE ==========
    initMusicToggle();
});

/* =============================================
   PARTICLE SYSTEM
   ============================================= */
function createParticles() {
    const container = document.getElementById('hero-particles');
    if (!container) return;

    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random positioning and timing
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (6 + Math.random() * 6) + 's';

        // Random sizes
        const size = 2 + Math.random() * 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Gold color variations
        const goldHue = 38 + Math.random() * 15;
        const goldSat = 60 + Math.random() * 30;
        const goldLight = 55 + Math.random() * 20;
        particle.style.background = `hsl(${goldHue}, ${goldSat}%, ${goldLight}%)`;
        particle.style.boxShadow = `0 0 ${4 + Math.random() * 8}px hsl(${goldHue}, ${goldSat}%, ${goldLight}%)`;

        container.appendChild(particle);
    }
}

/* =============================================
   NAVIGATION
   ============================================= */
function initNavigation() {
    const nav = document.getElementById('main-nav');
    const hamburger = document.getElementById('nav-hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = navLinks.querySelectorAll('a');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;

        // Update active link
        updateActiveNavLink();
    });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // Active nav link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                links.forEach(link => link.classList.remove('active'));
                const activeLink = navLinks.querySelector(`a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }
}

/* =============================================
   COUNTDOWN TIMER
   ============================================= */
function initCountdown() {
    const weddingDate = new Date('June 27, 2026 18:00:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* =============================================
   SCROLL ANIMATIONS (Intersection Observer)
   ============================================= */
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for siblings
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => observer.observe(el));
}

/* =============================================
   GALLERY LIGHTBOX
   ============================================= */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.remove('hidden');
                // Trigger reflow then add show class for animation
                requestAnimationFrame(() => {
                    lightbox.classList.add('show');
                });
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('show');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            document.body.style.overflow = '';
        }, 400);
    }

    lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
            closeLightbox();
        }
    });
}

/* =============================================
   BLESSINGS FORM & DISPLAY
   ============================================= */
function initBlessingsForm() {
    const form = document.getElementById('blessings-form');
    const grid = document.getElementById('blessings-grid');
    const emptyState = document.getElementById('blessings-empty');
    const countEl = document.getElementById('blessings-count');
    const toast = document.getElementById('form-toast');
    const submitBtn = document.getElementById('blessing-submit');

    // Load existing blessings from localStorage
    let blessings = loadBlessings();
    renderBlessings();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('blessing-name').value.trim();
        const relation = document.getElementById('blessing-relation').value;
        const message = document.getElementById('blessing-message').value.trim();

        if (!name || !relation || !message) return;

        // Show loading state
        const btnText = submitBtn.querySelector('.btn-text');
        const btnIcon = submitBtn.querySelector('.btn-icon');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        btnText.classList.add('hidden');
        btnIcon.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        submitBtn.disabled = true;

        // Simulate a brief delay for UX feel
        setTimeout(() => {
            // Create blessing object
            const blessing = {
                id: Date.now(),
                name: name,
                relation: relation,
                message: message,
                timestamp: new Date().toISOString()
            };

            // Add to array and save
            blessings.unshift(blessing);
            saveBlessings(blessings);

            // Render the new blessing
            renderBlessings();

            // Reset form
            form.reset();

            // Reset button
            btnText.classList.remove('hidden');
            btnIcon.classList.remove('hidden');
            btnLoader.classList.add('hidden');
            submitBtn.disabled = false;

            // Show success toast
            showToast();

            // Scroll to the new blessing
            const firstCard = grid.querySelector('.blessing-card');
            if (firstCard) {
                firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 800);
    });

    function renderBlessings() {
        grid.innerHTML = '';

        if (blessings.length === 0) {
            emptyState.classList.remove('hidden');
            countEl.textContent = '(0)';
            return;
        }

        emptyState.classList.add('hidden');
        countEl.textContent = `(${blessings.length})`;

        blessings.forEach((blessing, index) => {
            const card = createBlessingCard(blessing, index);
            grid.appendChild(card);
        });
    }

    function createBlessingCard(blessing, index) {
        const card = document.createElement('div');
        card.className = 'blessing-card';
        card.style.animationDelay = `${index * 0.1}s`;

        const initial = blessing.name.charAt(0).toUpperCase();
        const colorIndex = blessing.name.length % 8;
        const timeAgo = getTimeAgo(blessing.timestamp);

        card.innerHTML = `
            <div class="blessing-card-header">
                <div class="blessing-avatar avatar-color-${colorIndex}">
                    ${initial}
                </div>
                <div class="blessing-meta">
                    <div class="blessing-name">${escapeHtml(blessing.name)}</div>
                    <div class="blessing-relation">${escapeHtml(blessing.relation)}</div>
                </div>
            </div>
            <p class="blessing-message">"${escapeHtml(blessing.message)}"</p>
            <div class="blessing-time">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                ${timeAgo}
            </div>
        `;

        return card;
    }

    function showToast() {
        toast.classList.remove('hidden');
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.classList.add('hidden'), 500);
        }, 3500);
    }

    function getTimeAgo(timestamp) {
        const now = new Date();
        const then = new Date(timestamp);
        const seconds = Math.floor((now - then) / 1000);

        if (seconds < 5) return 'Just now';
        if (seconds < 60) return `${seconds} seconds ago`;

        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;

        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

        const days = Math.floor(hours / 24);
        if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`;

        const months = Math.floor(days / 30);
        return `${months} month${months > 1 ? 's' : ''} ago`;
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function saveBlessings(data) {
        try {
            localStorage.setItem('shivani_vaishnav_blessings', JSON.stringify(data));
        } catch (e) {
            console.warn('Could not save blessings to localStorage:', e);
        }
    }

    function loadBlessings() {
        try {
            const stored = localStorage.getItem('shivani_vaishnav_blessings');
            return stored ? JSON.parse(stored) : getDefaultBlessings();
        } catch (e) {
            return getDefaultBlessings();
        }
    }

    // No default blessings — only show blessings submitted by guests
    function getDefaultBlessings() {
        return [];
    }
}

/* =============================================
   MUSIC TOGGLE & AUTOPLAY
   ============================================= */
function initMusicToggle() {
    const btn = document.getElementById('music-toggle');
    const iconOn = document.getElementById('music-icon-on');
    const iconOff = document.getElementById('music-icon-off');
    const audio = document.getElementById('wedding-music');
    let isPlaying = false;
    let hasAutoPlayed = false;

    // Set a calm volume
    audio.volume = 0.35;

    function playMusic() {
        audio.play().then(() => {
            isPlaying = true;
            iconOn.classList.remove('hidden');
            iconOff.classList.add('hidden');
            btn.style.animation = 'pulse 1.5s ease-in-out infinite';
        }).catch(() => {
            // Autoplay blocked, will try again on next interaction
        });
    }

    function pauseMusic() {
        audio.pause();
        isPlaying = false;
        iconOn.classList.add('hidden');
        iconOff.classList.remove('hidden');
        btn.style.animation = 'none';
    }

    // Auto-play music on first user interaction (browser requirement)
    function autoPlayOnInteraction() {
        if (!hasAutoPlayed) {
            hasAutoPlayed = true;
            playMusic();
            // Remove listeners after first play
            document.removeEventListener('click', autoPlayOnInteraction);
            document.removeEventListener('touchstart', autoPlayOnInteraction);
            document.removeEventListener('scroll', autoPlayOnInteraction);
        }
    }

    document.addEventListener('click', autoPlayOnInteraction);
    document.addEventListener('touchstart', autoPlayOnInteraction);
    document.addEventListener('scroll', autoPlayOnInteraction);

    // Toggle button
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        hasAutoPlayed = true; // Prevent auto-play re-triggering
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });
}

/* =============================================
   UTILITY: Pulse animation for music btn
   ============================================= */
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(212, 168, 83, 0.4); }
        50% { box-shadow: 0 0 0 12px rgba(212, 168, 83, 0); }
    }
`;
document.head.appendChild(style);
