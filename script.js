/**
 * Keerthana Ramanathan Portfolio - Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Theme Toggle (Dark / Light Mode)
    // ==========================================================================
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference in localStorage, or fall back to system settings
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Default to system preferences or light theme
    const activeTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    htmlElement.setAttribute('data-theme', activeTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            showToast(`Switched to ${newTheme} mode`);
        });
    }

    // ==========================================================================
    // 2. Mobile Responsive Navigation Drawer
    // ==========================================================================
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Open/Close menu
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            mobileNavToggle.classList.toggle('active');
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu && mobileNavToggle && !navMenu.contains(e.target) && !mobileNavToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileNavToggle.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // 3. Active Nav Link on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    function highlightNavLink() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            // Adjustment for sticky header (72px height)
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ==========================================================================
    // 4. Interactive Demo Modals
    // ==========================================================================
    const demoModal = document.getElementById('demoModal');
    const demoTriggers = document.querySelectorAll('.demo-trigger');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOkBtn = document.getElementById('modalOkBtn');

    function openModal(e) {
        e.preventDefault();
        demoModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop main page scrolling
        
        // Accessibility focus trap setup
        modalCloseBtn.focus();
    }

    function closeModal() {
        demoModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }

    demoTriggers.forEach(trigger => {
        trigger.addEventListener('click', openModal);
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalOkBtn.addEventListener('click', closeModal);

    // Close modal on outside click
    demoModal.addEventListener('click', (e) => {
        if (e.target === demoModal) {
            closeModal();
        }
    });

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && demoModal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================================================
    // 5. Contact Form Simulation
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const formSubmitBtn = document.getElementById('formSubmitBtn');

    if (contactForm && formSubmitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show loading state on button
            const originalBtnText = formSubmitBtn.innerHTML;
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `
                <span>Sending Message...</span>
                <svg class="spinner-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
                    <path d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor"></path>
                </svg>
            `;

            // Simulate network API request delay (1.5 seconds)
            setTimeout(() => {
                // Restore button
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = originalBtnText;
                
                // Show success toast
                showToast("Thank you! Your message has been sent successfully.");
                
                // Clear inputs
                contactForm.reset();
            }, 1500);
        });
    }

    // ==========================================================================
    // 6. Resume Download Simulation
    // ==========================================================================
    const resumeDownloadBtn = document.getElementById('resumeDownloadBtn');
    const heroResumeBtn = document.getElementById('heroResumeBtn');

    const handleResumeDownload = () => {
        showToast("Starting Resume PDF download...");
    };

    if (resumeDownloadBtn) {
        resumeDownloadBtn.addEventListener('click', handleResumeDownload);
    }
    if (heroResumeBtn) {
        heroResumeBtn.addEventListener('click', handleResumeDownload);
    }

    // ==========================================================================
    // Helper: Toast Notifications
    // ==========================================================================
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    let toastTimeout;

    function showToast(message) {
        // Clear existing timeouts
        clearTimeout(toastTimeout);
        
        toastMessage.textContent = message;
        toast.classList.add('active');
        
        // Auto-dismiss after 3.5 seconds
        toastTimeout = setTimeout(() => {
            toast.classList.remove('active');
        }, 3500);
    }

    // ==========================================================================
    // 7. Certificate Carousel
    // ==========================================================================
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    let currentSlide = 0;
    let autoplayInterval;

    function showSlide(index) {
        if (slides.length === 0) return;
        
        // Loop bounds
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Update active slide class
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update indicators
        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Set up button event listeners
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });
    }

    // Set up dot indicator event listeners
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showSlide(i);
            resetAutoplay();
        });
    });

    // Autoplay function
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000); // Switch slide every 5 seconds
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    // Initialize carousel if slides exist
    if (slides.length > 0) {
        showSlide(0);
        startAutoplay();
    }

    // ==========================================================================
    // 8. Stacked Projects Card Deck
    // ==========================================================================
    const deckCards = document.querySelectorAll('.project-deck-card');
    const deckPrevBtn = document.getElementById('deckPrevBtn');
    const deckNextBtn = document.getElementById('deckNextBtn');
    let activeDeckIndex = 0;

    function updateDeck() {
        if (deckCards.length === 0) return;

        deckCards.forEach((card, idx) => {
            // Remove all state classes
            card.classList.remove('state-0', 'state-1', 'state-2', 'state-swiped');

            if (idx < activeDeckIndex) {
                // Card has been swiped away
                card.classList.add('state-swiped');
            } else if (idx === activeDeckIndex) {
                // Top active card
                card.classList.add('state-0');
            } else if (idx === activeDeckIndex + 1) {
                // Second card in stack
                card.classList.add('state-1');
            } else {
                // Third card or below
                card.classList.add('state-2');
            }
        });

        // Button state transitions
        if (activeDeckIndex === 0) {
            // First slide: show only large next button
            deckPrevBtn.classList.remove('visible');
            deckNextBtn.classList.remove('small');
            deckNextBtn.style.opacity = '1';
            deckNextBtn.style.pointerEvents = 'auto';
        } else if (activeDeckIndex === deckCards.length - 1) {
            // Last slide: show only prev button (or next is hidden)
            deckPrevBtn.classList.add('visible');
            deckNextBtn.classList.add('small');
            deckNextBtn.style.opacity = '0';
            deckNextBtn.style.pointerEvents = 'none';
        } else {
            // Middle slide(s): show both as normal (small) buttons
            deckPrevBtn.classList.add('visible');
            deckNextBtn.classList.add('small');
            deckNextBtn.style.opacity = '1';
            deckNextBtn.style.pointerEvents = 'auto';
        }
    }

    if (deckNextBtn && deckPrevBtn) {
        deckNextBtn.addEventListener('click', () => {
            if (activeDeckIndex < deckCards.length - 1) {
                activeDeckIndex++;
                updateDeck();
            }
        });

        deckPrevBtn.addEventListener('click', () => {
            if (activeDeckIndex > 0) {
                activeDeckIndex--;
                updateDeck();
            }
        });
    }

    // Initialize deck
    if (deckCards.length > 0) {
        updateDeck();
    }
});

// Adding styles for loading spinner dynamically so index.css isn't cluttered
const styleElement = document.createElement('style');
styleElement.innerHTML = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    .spinner-icon {
        margin-left: 0.5rem;
    }
`;
document.head.appendChild(styleElement);
