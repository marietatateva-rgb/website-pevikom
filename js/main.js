document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const supportsIntersectionObserver = 'IntersectionObserver' in window;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = supportsIntersectionObserver
        ? new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions)
        : null;

    function registerAnimatedElements() {
        const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .stagger-item');
        elements.forEach(el => {
            if (supportsIntersectionObserver) {
                observer.observe(el);
            } else {
                el.classList.add('visible');
            }
        });
    }

    // Add animation classes to elements
    function addAnimationClasses() {
        // Service cards
        document.querySelectorAll('.service-card').forEach((card, index) => {
            card.classList.add('stagger-item');
        });

        // Promo cards
        document.querySelectorAll('.promo-card').forEach((card, index) => {
            card.classList.add('stagger-item');
        });

        // Gallery items
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            if (index % 2 === 0) {
                item.classList.add('slide-in-left');
            } else {
                item.classList.add('slide-in-right');
            }
        });

        // Category groups
        document.querySelectorAll('.category-group').forEach((group, index) => {
            group.classList.add('stagger-item');
        });

        // Mission highlights
        document.querySelectorAll('.highlight-card').forEach((card, index) => {
            card.classList.add('stagger-item');
        });

        // Contact sections
        const contactInfo = document.querySelector('.contact-info');
        const contactForm = document.querySelector('.contact-form');
        if (contactInfo) contactInfo.classList.add('slide-in-left');
        if (contactForm) contactForm.classList.add('slide-in-right');
    }

    // Register any animation classes defined directly in the markup
    registerAnimatedElements();

    addAnimationClasses();
    registerAnimatedElements();

    // ========================================
    // INTERACTIVE FORM WITH VALIDATION
    // ========================================
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitButton = form?.querySelector('.submit-button');
    const successMessage = document.getElementById('successMessage');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate individual field
    function validateField(input, errorId, validationFn) {
        const errorElement = document.getElementById(errorId);
        const isValid = validationFn(input.value);

        if (!isValid && input.value.trim() !== '') {
            input.classList.add('error');
            input.classList.remove('success');
            errorElement.classList.add('show');
        } else if (isValid) {
            input.classList.remove('error');
            input.classList.add('success');
            errorElement.classList.remove('show');
        } else {
            input.classList.remove('error', 'success');
            errorElement.classList.remove('show');
        }

        return isValid;
    }

    // Real-time validation
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            validateField(this, 'nameError', value => value.trim().length >= 2);
        });

        nameInput.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this, 'nameError', value => value.trim().length >= 2);
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateField(this, 'emailError', value => emailRegex.test(value));
        });

        emailInput.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this, 'emailError', value => emailRegex.test(value));
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            validateField(this, 'messageError', value => value.trim().length >= 10);
        });

        messageInput.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this, 'messageError', value => value.trim().length >= 10);
            }
        });
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isNameValid = validateField(nameInput, 'nameError', value => value.trim().length >= 2);
            const isEmailValid = validateField(emailInput, 'emailError', value => emailRegex.test(value));
            const isMessageValid = validateField(messageInput, 'messageError', value => value.trim().length >= 10);

            // If any field is invalid, stop
            if (!isNameValid || !isEmailValid || !isMessageValid) {
                // Shake the first invalid field
                const firstInvalid = form.querySelector('.error');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            // Add loading state
            submitButton.classList.add('loading');
            submitButton.querySelector('.button-text').textContent = 'Изпраща се...';

            // Simulate form submission (replace with actual AJAX call)
            setTimeout(() => {
                // Remove loading state
                submitButton.classList.remove('loading');
                submitButton.querySelector('.button-text').textContent = 'Изпрати';

                // Show success message
                successMessage.classList.add('show');

                // Reset form
                form.reset();
                nameInput.classList.remove('success');
                emailInput.classList.remove('success');
                messageInput.classList.remove('success');

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1500);
        });
    }

    // ========================================
    // NUMBER COUNTER ANIMATION (for statistics)
    // ========================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Add counter animation to any element with data-counter attribute
    const counters = document.querySelectorAll('[data-counter]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-counter'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
});