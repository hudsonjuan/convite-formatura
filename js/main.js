document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll animations
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animated');
            }
        });
    };

    // Add scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    
    // Initial check in case elements are already in view
    animateOnScroll();

    // Scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button
    const toggleScrollToTop = () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    };

    window.addEventListener('scroll', toggleScrollToTop);
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add animation classes to elements when they come into view
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Add WhatsApp number to RSVP buttons
    const whatsappNumber = '+5598985239506'; // Replace with your WhatsApp number in international format (e.g., 5511999999999)
    const confirmBtn = document.querySelector('.btn.confirm');
    const declineBtn = document.querySelector('.btn.decline');
    
    if (confirmBtn && whatsappNumber) {
        confirmBtn.href = `https://wa.me/${whatsappNumber}?text=Olá! Confirmo minha presença na sua formatura! 🎓`;
    }
    
    if (declineBtn && whatsappNumber) {
        declineBtn.href = `https://wa.me/${whatsappNumber}?text=Infelizmente não poderei comparecer à sua formatura. Desejo muito sucesso! 🎓`;
    }
});

// Add scroll reveal animation
const scrollReveal = ScrollReveal({
    origin: 'bottom',
    distance: '30px',
    duration: 1000,
    reset: true
});

scrollReveal.reveal('.info-card', { 
    interval: 200,
    origin: 'bottom',
    distance: '30px',
    delay: 200
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
