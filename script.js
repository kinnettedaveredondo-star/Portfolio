// ============================================
// Navigation Handling
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Initialize animations
    observeElements();
});

// ============================================
// Navigation Active Link Update
// ============================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ============================================
// Form Submission Handler
// ============================================
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = e.target.elements[0].value;
    const email = e.target.elements[1].value;
    const message = e.target.elements[2].value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
    
    // Reset form
    e.target.reset();
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });
}

// ============================================
// Email Validation
// ============================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// Intersection Observer for Animations
// ============================================
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and items
    document.querySelectorAll('.project-card, .skill-category, .experience-item, .stat').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// Smooth Scroll Enhancement
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for nav links that use smooth scroll
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// Scroll to Top Button (Optional Enhancement)
// ============================================
window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const navbar = document.querySelector('.navbar');
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// Keyboard Navigation Support
// ============================================
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
});

// ============================================
// Parallax Background
// ============================================
(function initializeParallaxBackground() {
    const canvases = [
        document.getElementById('parallax-particles'),
        document.getElementById('parallax-orbs')
    ];
    const contexts = canvases.map(canvas => canvas.getContext('2d'));
    const footer = document.querySelector('.footer');

    let width = 0;
    let height = 0;
    let scrollPosition = window.scrollY;
    let previousScrollPosition = scrollPosition;
    let parallaxSpeed = 1;
    const mouse = { x: 0, y: 0 };

    function resizeCanvases() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvases.forEach(canvas => {
            canvas.width = width;
            canvas.height = height;
        });
    }

    window.addEventListener('resize', resizeCanvases);
    window.addEventListener('scroll', () => {
        scrollPosition = window.scrollY;
    });
    window.addEventListener('mousemove', event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });
    resizeCanvases();

    function getParallaxSpeed() {
        const footerCenter = footer.offsetTop + footer.offsetHeight / 2;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
        const footerScrollPosition = Math.min(
            maxScroll,
            Math.max(0, footerCenter - height / 2)
        );
        const progress = footerScrollPosition === 0
            ? 1
            : Math.min(1, scrollPosition / footerScrollPosition);

        return 1 + progress * 3;
    }

    function moveWithScroll(position, scrollDelta) {
        return ((position - scrollDelta * 0.2) % height + height) % height;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = Math.random() - 0.5;
            this.vy = Math.random() - 0.5;
        }

        update(speed) {
            this.x += this.vx * speed;
            this.y += this.vy * speed;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw(context, glow) {
            context.beginPath();
            context.arc(this.x, this.y, 2, 0, Math.PI * 2);
            context.fillStyle = `rgba(0, 200, 255, ${glow})`;
            context.fill();
        }
    }

    const particles = Array.from({ length: 80 }, () => new Particle());

    function drawParticles(context) {
        context.clearRect(0, 0, width, height);

        const speed = 0.5 * parallaxSpeed;
        const glow = 0.3 + scrollPosition * 0.0005;
        const distanceLimit = 100 + scrollPosition * 0.05;
        const scrollDelta = scrollPosition - previousScrollPosition;

        particles.forEach(particle => {
            particle.y = moveWithScroll(particle.y, scrollDelta);
            particle.update(speed);
            particle.draw(context, glow);
        });

        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < distanceLimit) {
                    context.strokeStyle = `rgba(0, 200, 255, ${1 - distance / distanceLimit})`;
                    context.beginPath();
                    context.moveTo(particles[a].x, particles[a].y);
                    context.lineTo(particles[b].x, particles[b].y);
                    context.stroke();
                }
            }
        }
    }

    class Orb {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = 20 + Math.random() * 40;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
        }

        update(speed) {
            this.x += this.vx * speed;
            this.y += this.vy * speed;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            this.x += (mouse.x - this.x) * 0.001;
            this.y += (mouse.y - this.y) * 0.001;
        }

        draw(context) {
            const gradient = context.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.size
            );
            gradient.addColorStop(0, 'rgba(0, 200, 255, 0.25)');
            gradient.addColorStop(1, 'rgba(0, 200, 255, 0)');

            context.fillStyle = gradient;
            context.beginPath();
            context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            context.fill();
        }
    }

    const orbs = Array.from({ length: 15 }, () => new Orb());

    function drawOrbs(context) {
        context.clearRect(0, 0, width, height);
        const speed = parallaxSpeed;
        const scrollDelta = scrollPosition - previousScrollPosition;

        orbs.forEach(orb => {
            orb.y = moveWithScroll(orb.y, scrollDelta);
            orb.update(speed);
            orb.draw(context);
        });
    }

    function animate() {
        parallaxSpeed = getParallaxSpeed();
        drawParticles(contexts[0]);
        drawOrbs(contexts[1]);
        previousScrollPosition = scrollPosition;
        requestAnimationFrame(animate);
    }

    animate();
})();
