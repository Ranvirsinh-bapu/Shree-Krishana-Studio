// Custom Cursor Logic (Camera Style)
document.addEventListener('DOMContentLoaded', () => {
    // Create cursor elements
    const cursorViewfinder = document.createElement('div');
    const cursorDot = document.createElement('div');
    cursorViewfinder.className = 'cursor-viewfinder';
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorViewfinder);
    document.body.appendChild(cursorDot);

    // Mouse movement
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows immediately (Red Rec Dot)
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Viewfinder follows with slight delay
        cursorViewfinder.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 300, fill: "forwards" });
    });

    // Hover effects for Focus
    const interactiveElements = document.querySelectorAll('a, button, .btn, .service-card, .portfolio-item, .about-img, input, textarea, select');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });

    // Text input cursor handling
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorViewfinder.style.opacity = '0';
            cursorDot.style.opacity = '0';
            document.body.style.cursor = 'text';
        });
        el.addEventListener('mouseleave', () => {
            cursorViewfinder.style.opacity = '1';
            cursorDot.style.opacity = '1';
            document.body.style.cursor = 'none';
        });
    });
});

// Navigation Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Simple Portfolio Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if(filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Filter logic can be extended here
        });
    });
}
