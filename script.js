// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});


// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.featured-item, .about-content, .release-item, .show-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const topic = contactForm.querySelector('select').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !topic || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Play overlay functionality for music releases
document.querySelectorAll('.play-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        e.preventDefault();
        const releaseItem = overlay.closest('.release-item');
        const releaseTitle = releaseItem.querySelector('h4').textContent;
        
        // You can add actual music player functionality here
        alert(`Playing ${releaseTitle} - Add your music player integration here`);
    });
});


// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation for images (excluding hero image and about image)
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img:not(.hero-image):not(.about-image)');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Add hover effects for social icons
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0) scale(1)';
    });
});

// Add counter animation for show dates
function animateCounters() {
    const counters = document.querySelectorAll('.show-date .day');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 20;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 50);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when shows section is visible
const showsSection = document.querySelector('.shows');
if (showsSection) {
    const showsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                showsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    showsObserver.observe(showsSection);
}

// Add typing effect for hero tagline
function typeWriter(element, text, speed = 100) {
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

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTagline = document.querySelector('.hero-tagline');
    if (heroTagline) {
        const originalText = heroTagline.textContent;
        setTimeout(() => {
            typeWriter(heroTagline, originalText, 50);
        }, 1000);
    }

    // Initialize shows and render (Google Sheet if configured, else local)
    (async () => {
        initializeShowsStorage();
        await syncShowsFromSheetIfConfigured();
        renderFeaturedShows();
        renderShowsList();
    })();

    // Live updates across tabs/windows via storage event
    window.addEventListener('storage', (e) => {
        if (e.key === SHOWS_STORAGE_KEY) {
            renderFeaturedShows();
            renderShowsList();
        }
    });

    // Live updates via BroadcastChannel (same-origin tabs)
    try {
        const channel = new BroadcastChannel('armonium_shows');
        channel.addEventListener('message', (event) => {
            if (event && event.data === 'shows_updated') {
                renderFeaturedShows();
                renderShowsList();
            }
        });
    } catch (_) {
        // BroadcastChannel not supported; storage event fallback will handle
    }

    // Polling fallback (for file:// or browsers that don't emit events)
    let lastRawShows = null;
    try { lastRawShows = localStorage.getItem(SHOWS_STORAGE_KEY); } catch (_) {}
    const pollIntervalMs = 30000; // check sheet every 30s
    setInterval(async () => {
        try {
            const updated = await syncShowsFromSheetIfConfigured();
            if (updated) {
                lastRawShows = localStorage.getItem(SHOWS_STORAGE_KEY);
                renderFeaturedShows();
                renderShowsList();
                return;
            }
            const currentRaw = localStorage.getItem(SHOWS_STORAGE_KEY);
            if (currentRaw !== lastRawShows) {
                lastRawShows = currentRaw;
                renderFeaturedShows();
                renderShowsList();
            }
        } catch (_) {}
    }, pollIntervalMs);
});

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
createScrollProgress();

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could be used for navigation
            console.log('Swipe up detected');
        } else {
            // Swipe down - could be used for navigation
            console.log('Swipe down detected');
        }
    }
}

// Add lazy loading for images (excluding hero image)
function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Skip hero image for lazy loading
                if (img.classList.contains('hero-image')) {
                    return;
                }
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]:not(.hero-image)').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
lazyLoadImages();

// Add performance optimization
window.addEventListener('load', () => {
    // Remove loading animations after page load
    document.body.classList.add('loaded');
    
    // Preload critical resources
    const criticalImages = [
        // Add your critical image URLs here
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
});

// Add error handling for hero image
const heroImage = document.querySelector('.hero-image');
if (heroImage) {
    heroImage.addEventListener('error', () => {
        console.log('Hero image failed to load, using fallback');
        // You can add a fallback image here
    });
}

// Add accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #667eea;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1002;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    const mainContent = document.querySelector('.hero');
    if (mainContent) {
        mainContent.id = 'main';
    }
});

console.log('Armonium website loaded successfully! 🎵');

// ---------------- Shows (Admin-managed or Google Sheets) ----------------
const SHOWS_STORAGE_KEY = 'armonium_shows_v1';
// Google Sheet config (adjust GID to the tab you use). You can also set SHEET_PUBLISHED_CSV directly.
const SHEET_ID = '1QVA32Nd_MVq7bYIWW2LECLiacB2Ow8QiJ1ei16_5XgI';
let SHEET_GID = '0'; // change to your tab gid if not the first sheet
// If you published the sheet to the web as CSV, paste that URL here; else leave empty
let SHEET_PUBLISHED_CSV = '';

function getDefaultShows() {
    return [
        {
            date: '2025-12-15',
            title: 'Club Underground',
            city: 'Barcelona, Spain',
            time: '23:00 - 06:00',
            ticketsUrl: '#'
        },
        {
            date: '2025-12-22',
            title: 'Warehouse Party',
            city: 'Madrid, Spain',
            time: '22:00 - 05:00',
            ticketsUrl: '#'
        },
        {
            date: '2026-01-05',
            title: "New Year's Eve Special",
            city: 'Ibiza, Spain',
            time: '23:30 - 08:00',
            ticketsUrl: '#'
        }
    ];
}

function initializeShowsStorage() {
    try {
        const existing = localStorage.getItem(SHOWS_STORAGE_KEY);
        if (!existing) {
            localStorage.setItem(SHOWS_STORAGE_KEY, JSON.stringify(getDefaultShows()));
        }
    } catch (e) {
        console.warn('LocalStorage not available, using defaults in-memory');
    }
}

function readShows() {
    try {
        const raw = localStorage.getItem(SHOWS_STORAGE_KEY);
        if (!raw) return getDefaultShows();
        const shows = JSON.parse(raw);
        return Array.isArray(shows) ? shows : getDefaultShows();
    } catch (e) {
        return getDefaultShows();
    }
}

function parseCsvShows(csvText) {
    // Remove potential UTF-8 BOM
    if (csvText.charCodeAt(0) === 0xFEFF) {
        csvText = csvText.slice(1);
    }
    const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
    if (lines.length === 0) return [];

    const parseLine = (line) => {
        const result = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (inQuotes) {
                if (char === '"') {
                    if (i + 1 < line.length && line[i + 1] === '"') {
                        current += '"';
                        i++;
                    } else {
                        inQuotes = false;
                    }
                } else {
                    current += char;
                }
            } else {
                if (char === '"') {
                    inQuotes = true;
                } else if (char === ',') {
                    result.push(current);
                    current = '';
                } else {
                    current += char;
                }
            }
        }
        result.push(current);
        return result.map(s => s.trim());
    };

    const header = parseLine(lines[0]).map(h => h.trim().toLowerCase());
    const getIndex = (names) => names.map(n => header.indexOf(n)).find(i => i !== -1);
    const idxDate = getIndex(['fecha', 'date']);
    const idxTitle = getIndex(['titulo', 'título', 'title']);
    const idxLugar = getIndex(['lugar', 'ciudad', 'venue', 'city']);
    const idxHora = getIndex(['hora', 'time']);
    const idxTickets = getIndex(['tickets link', 'tickets', 'link']);
    if (idxDate == null || idxTitle == null) return [];

    const shows = [];
    for (let i = 1; i < lines.length; i++) {
        const cols = parseLine(lines[i]);
        if (!cols.length) continue;
        const dateRaw = (cols[idxDate] || '').trim();
        const titleRaw = (cols[idxTitle] || '').trim();
        if (!dateRaw || !titleRaw) continue;
        const parsedDate = new Date(dateRaw);
        const iso = isNaN(parsedDate.getTime()) ? dateRaw : parsedDate.toISOString().slice(0,10);
        shows.push({
            date: iso,
            title: titleRaw,
            city: (idxLugar != null ? (cols[idxLugar] || '').trim() : ''),
            time: (idxHora != null ? (cols[idxHora] || '').trim() : ''),
            ticketsUrl: (idxTickets != null ? (cols[idxTickets] || '').trim() : '')
        });
    }
    return shows;
}

function sheetCandidateUrls() {
    const ts = Date.now();
    const urls = [];
    if (SHEET_PUBLISHED_CSV) {
        urls.push(`${SHEET_PUBLISHED_CSV}${SHEET_PUBLISHED_CSV.includes('?') ? '&' : '?'}cachebust=${ts}`);
    }
    // gviz CSV export for first/selected sheet
    urls.push(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}&cachebust=${ts}`);
    // legacy export CSV endpoint
    urls.push(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}&cachebust=${ts}`);
    return urls;
}

async function syncShowsFromSheetIfConfigured() {
    const candidates = sheetCandidateUrls();
    for (const url of candidates) {
        try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) continue;
            const text = await res.text();
            const parsed = parseCsvShows(text);
            if (parsed && parsed.length) {
                localStorage.setItem(SHOWS_STORAGE_KEY, JSON.stringify(parsed));
                return true;
            }
        } catch (_) {
            // try next
        }
    }
    return false;
}

function formatDateParts(isoDate) {
    const d = new Date(isoDate);
    const day = String(d.getDate()).padStart(2, '0');
    const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = String(d.getFullYear());
    return { day, month, year };
}

function renderFeaturedShows() {
    const container = document.getElementById('featured-shows');
    if (!container) return;
    const shows = readShows()
        .slice()
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 2);
    container.innerHTML = shows.map(show => {
        const { day, month } = formatDateParts(show.date);
        return `
            <div class="show-card">
                <div class="show-date">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>
                <div class="show-info">
                    <h4>${show.title}</h4>
                    <p>${show.city}</p>
                    <a href="${show.ticketsUrl || '#'}" class="btn btn-small" target="_blank" rel="noopener">Get Tickets</a>
                </div>
            </div>
        `;
    }).join('');
}

function renderShowsList() {
    const list = document.getElementById('shows-list');
    if (!list) return;
    const shows = readShows()
        .slice()
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    list.innerHTML = shows.map(show => {
        const { day, month, year } = formatDateParts(show.date);
        const safeTickets = show.ticketsUrl || '#';
        return `
            <div class="show-item">
                <div class="show-date">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                    <span class="year">${year}</span>
                </div>
                <div class="show-details">
                    <h4>${show.title}</h4>
                    <p class="show-location">${show.city}</p>
                    <p class="show-time">${show.time || ''}</p>
                </div>
                <div class="show-actions">
                    <a href="${safeTickets}" class="btn btn-primary" target="_blank" rel="noopener">Get Tickets</a>
                </div>
            </div>
        `;
    }).join('');
}
