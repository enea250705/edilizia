// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
        }
    });
});

// Form Submission
const form = document.querySelector('.contatti-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Grazie per il tuo messaggio! Ti contatteremo al più presto.');
        form.reset();
    });
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    }
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements that need animation
document.addEventListener('DOMContentLoaded', () => {
    // Animate service cards with stagger effect
    const serviceCards = document.querySelectorAll('.servizio-card');
    serviceCards.forEach((card, index) => {
        observer.observe(card);
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Animate project cards with stagger effect
    const projectCards = document.querySelectorAll('.progetto-card');
    projectCards.forEach((card, index) => {
        observer.observe(card);
        card.style.transitionDelay = `${index * 0.15}s`;
    });

    // Animate section headers
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        observer.observe(header);
    });

    // Animate chi siamo content
    const chiSiamoContent = document.querySelector('.chi-siamo-content');
    if (chiSiamoContent) {
        observer.observe(chiSiamoContent);
    }

    // Animate image placeholder
    const imagePlaceholder = document.querySelector('.image-placeholder');
    if (imagePlaceholder) {
        observer.observe(imagePlaceholder);
    }
});

// Smooth number animation on service cards
const serviceNumbers = document.querySelectorAll('.servizio-number');
serviceNumbers.forEach(number => {
    number.addEventListener('mouseenter', () => {
        number.style.transform = 'scale(1.1) rotate(5deg)';
    });
    number.addEventListener('mouseleave', () => {
        number.style.transform = 'scale(1) rotate(0deg)';
    });
});


