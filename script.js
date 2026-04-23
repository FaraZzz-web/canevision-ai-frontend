document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // Form Validation Logic
    const form = document.getElementById('signup-form');
    const inputs = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        password: document.getElementById('password')
    };
    
    const errors = {
        name: document.getElementById('name-error'),
        email: document.getElementById('email-error'),
        phone: document.getElementById('phone-error'),
        password: document.getElementById('password-error')
    };

    const strengthBar = document.querySelector('.strength-bar');

    // Validation Functions
    const validateName = (val) => val.trim().length >= 2 ? '' : 'Please enter your full name.';
    const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? '' : 'Please enter a valid work email address.';
    const validatePhone = (val) => /^\+?[\d\s-]{10,}$/.test(val) ? '' : 'Please enter a valid phone number.';
    
    const checkPasswordStrength = (val) => {
        let score = 0;
        if (val.length >= 8) score++;
        if (val.match(/[A-Z]/)) score++;
        if (val.match(/[0-9]/)) score++;
        if (val.match(/[^A-Za-z0-9]/)) score++;
        return score;
    };

    const validatePassword = (val) => {
        if (val.length < 8) return 'Password must be at least 8 characters long.';
        return '';
    };

    const updatePasswordStrength = (val) => {
        const score = checkPasswordStrength(val);
        let color = 'transparent';
        let width = '0%';
        
        if (val.length > 0) {
            if (score <= 1) { color = '#FF5252'; width = '25%'; } // Weak
            else if (score === 2) { color = '#D6A87C'; width = '50%'; } // Fair
            else if (score === 3) { color = '#9CCC65'; width = '75%'; } // Good
            else { color = '#00E676'; width = '100%'; } // Strong
        }
        
        strengthBar.style.width = width;
        strengthBar.style.backgroundColor = color;
    };

    // Add Event Listeners
    Object.keys(inputs).forEach(key => {
        const input = inputs[key];
        
        // Remove invalid state on focus
        input.addEventListener('focus', () => {
            input.parentElement.parentElement.classList.remove('invalid');
        });

        // Validate on blur
        input.addEventListener('blur', () => {
            validateField(key);
        });

        // Real-time validation and strength meter
        input.addEventListener('input', () => {
            if (input.parentElement.parentElement.classList.contains('invalid')) {
                validateField(key);
            }
            if (key === 'password') {
                updatePasswordStrength(input.value);
            }
        });
    });

    const validateField = (key) => {
        const input = inputs[key];
        const val = input.value;
        let errorMsg = '';

        if (!val.trim()) {
            errorMsg = 'This field is required.';
        } else {
            switch(key) {
                case 'name': errorMsg = validateName(val); break;
                case 'email': errorMsg = validateEmail(val); break;
                case 'phone': errorMsg = validatePhone(val); break;
                case 'password': errorMsg = validatePassword(val); break;
            }
        }

        const formGroup = input.parentElement.parentElement;
        if (errorMsg) {
            formGroup.classList.add('invalid');
            errors[key].textContent = errorMsg;
            return false;
        } else {
            formGroup.classList.remove('invalid');
            errors[key].textContent = '';
            return true;
        }
    };

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        Object.keys(inputs).forEach(key => {
            if (!validateField(key)) {
                isValid = false;
            }
        });

        if (isValid) {
            const submitBtn = document.getElementById('submit-btn');
            const successMsg = document.getElementById('success-message');
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
            
            // Simulate API interaction
            setTimeout(() => {
                form.classList.add('hidden');
                successMsg.classList.remove('hidden');
            }, 1800);
        }
    });

    // Reveal Animation on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .stat, .scanner-box').forEach(el => {
        el.style.opacity = "0";
        // Do not add translateY to scanner box and stats as they have their own transform
        if(el.classList.contains('feature-card')) {
             el.style.transform = "translateY(30px)";
        }
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });
});
