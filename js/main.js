// Main JavaScript for Portfolio Website

// ============================================
// Dark Mode Toggle with localStorage
// ============================================
(function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const themeIcon = document.getElementById('theme-icon');
    const themeIconMobile = document.getElementById('theme-icon-mobile');
    const html = document.documentElement;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply the saved theme
    if (currentTheme === 'dark') {
        html.classList.add('dark');
        themeIcon?.classList.remove('bi-moon-fill');
        themeIcon?.classList.add('bi-sun-fill');
        themeIconMobile?.classList.remove('bi-moon-fill');
        themeIconMobile?.classList.add('bi-sun-fill');
    }

    // Toggle theme function
    function toggleTheme() {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        
        // Update icons
        if (isDark) {
            themeIcon?.classList.remove('bi-moon-fill');
            themeIcon?.classList.add('bi-sun-fill');
            themeIconMobile?.classList.remove('bi-moon-fill');
            themeIconMobile?.classList.add('bi-sun-fill');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon?.classList.remove('bi-sun-fill');
            themeIcon?.classList.add('bi-moon-fill');
            themeIconMobile?.classList.remove('bi-sun-fill');
            themeIconMobile?.classList.add('bi-moon-fill');
            localStorage.setItem('theme', 'light');
        }
    }

    // Add event listeners
    themeToggle?.addEventListener('click', toggleTheme);
    themeToggleMobile?.addEventListener('click', toggleTheme);
})();

// ============================================
// Mobile Menu Toggle
// ============================================
(function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenu?.classList.toggle('show');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu?.classList.contains('show')) {
            icon?.classList.remove('bi-list');
            icon?.classList.add('bi-x-lg');
        } else {
            icon?.classList.remove('bi-x-lg');
            icon?.classList.add('bi-list');
        }
    });

    // Close mobile menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu?.classList.remove('show');
            const icon = mobileMenuBtn?.querySelector('i');
            icon?.classList.remove('bi-x-lg');
            icon?.classList.add('bi-list');
        });
    });
})();

// ============================================
// Smooth Scroll Navigation
// ============================================
(function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
})();

// ============================================
// Navbar Scroll Effect
// ============================================
(function() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
        
        lastScroll = currentScroll;
    });

    // Update active navigation link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`a[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink?.classList.add('active');
            }
        });
    }
})();

// ============================================
// Animated Skill Progress Bars with Intersection Observer
// ============================================
(function() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                // Set CSS variable for width
                progressBar.style.setProperty('--progress-width', `${progress}%`);
                
                // Animate the progress bar
                setTimeout(() => {
                    progressBar.style.width = `${progress}%`;
                    progressBar.classList.add('animate');
                }, 100);
                
                // Unobserve after animation
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);

    // Observe all progress bars
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
})();

// ============================================
// Scroll Reveal Animation
// ============================================
(function() {
    const revealElements = document.querySelectorAll('.skill-card, .project-card, .achievement-card, #about > div > div');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });
})();

// ============================================
// Scroll to Top Button
// ============================================
(function() {
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn?.classList.add('show');
        } else {
            scrollTopBtn?.classList.remove('show');
        }
    });

    scrollTopBtn?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
})();

// ============================================
// GitHub Stats Integration
// ============================================
(function() {
    // Replace 'yourusername' with your actual GitHub username
    const githubUsername = 'yourusername'; // CHANGE THIS TO YOUR GITHUB USERNAME
    
    // Update GitHub stats images
    const contributionsImg = document.getElementById('github-contributions');
    const languagesImg = document.getElementById('github-languages');
    const statsImg = document.getElementById('github-stats');
    
    if (contributionsImg && githubUsername !== 'yourusername') {
        contributionsImg.src = `https://ghchart.rshah.org/${githubUsername}`;
        contributionsImg.alt = `GitHub Contributions for ${githubUsername}`;
    }
    
    if (languagesImg && githubUsername !== 'yourusername') {
        languagesImg.src = `https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=default`;
        languagesImg.alt = `Top Languages for ${githubUsername}`;
    }
    
    if (statsImg && githubUsername !== 'yourusername') {
        statsImg.src = `https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=default`;
        statsImg.alt = `GitHub Stats for ${githubUsername}`;
    }
    
    // Update GitHub profile links
    const githubLinks = document.querySelectorAll('a[href*="github.com/yourusername"]');
    githubLinks.forEach(link => {
        if (githubUsername !== 'yourusername') {
            link.href = link.href.replace('yourusername', githubUsername);
        }
    });
})();

// ============================================
// Contact Form Handling (Frontend Only)
// ============================================
(function() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show success message (in a real application, this would send to a backend)
        alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`);
        
        // Reset form
        contactForm.reset();
    });
})();

// ============================================
// Page Load Animation
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add fade-in animation to hero section
    const hero = document.querySelector('#home > div > div');
    if (hero) {
        hero.style.opacity = '0';
        hero.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            hero.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            hero.style.opacity = '1';
            hero.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ============================================
// Keyboard Navigation Support
// ============================================
(function() {
    // Add keyboard support for theme toggle
    document.addEventListener('keydown', (e) => {
        // Alt + T to toggle theme
        if (e.altKey && e.key === 't') {
            e.preventDefault();
            document.getElementById('theme-toggle')?.click();
        }
    });
})();

// ============================================
// Performance Optimization: Lazy Loading Images
// ============================================
(function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
})();

// ============================================
// Console Message
// ============================================
console.log('%c👋 Hello! Welcome to my portfolio.', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%c💻 Built with HTML, CSS, JavaScript, Tailwind CSS', 'color: #9333ea; font-size: 12px;');
console.log('%c🔗 GitHub: https://github.com/yourusername', 'color: #10b981; font-size: 12px;');

