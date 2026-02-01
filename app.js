/**
 * Sacred Grove Resort Sohra - Interactive JavaScript
 * Digital detox retreat website functionality
 */

(function () {
    'use strict';

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const quietModeToggle = document.getElementById('quietModeToggle');
    const backToTop = document.getElementById('backToTop');
    const bookingForm = document.getElementById('bookingForm');
    const faqItems = document.querySelectorAll('.faq-item');
    const villaButtons = document.querySelectorAll('.villa-details-btn');
    const modals = document.querySelectorAll('.modal');

    // ============================================
    // NAVBAR SCROLL BEHAVIOR
    // ============================================
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (currentScroll > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    // ============================================
    // MOBILE NAVIGATION
    // ============================================
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // BACK TO TOP
    // ============================================
    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // QUIET MODE (REDUCED MOTION)
    // ============================================
    function initQuietMode() {
        const savedPreference = localStorage.getItem('quietMode');
        if (savedPreference === 'true') {
            document.body.classList.add('quiet-mode');
        }
    }

    if (quietModeToggle) {
        quietModeToggle.addEventListener('click', function () {
            document.body.classList.toggle('quiet-mode');
            const isQuiet = document.body.classList.contains('quiet-mode');
            localStorage.setItem('quietMode', isQuiet);
        });
    }

    initQuietMode();

    // ============================================
    // FAQ ACCORDION
    // ============================================
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ============================================
    // VILLA MODALS
    // ============================================
    function openModal(villaType) {
        const modal = document.getElementById(`modal-${villaType}`);
        if (modal) {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            // Focus on close button for accessibility
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) closeBtn.focus();
        }
    }

    window.closeModal = function (villaType) {
        const modal = document.getElementById(`modal-${villaType}`);
        if (modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    };

    // Villa button click handlers
    villaButtons.forEach(button => {
        button.addEventListener('click', function () {
            const villaType = this.getAttribute('data-villa');
            openModal(villaType);
        });
    });

    // Modal close handlers
    modals.forEach(modal => {
        const backdrop = modal.querySelector('.modal-backdrop');
        const closeBtn = modal.querySelector('.modal-close');
        const villaType = modal.id.replace('modal-', '');

        if (backdrop) {
            backdrop.addEventListener('click', () => closeModal(villaType));
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeModal(villaType));
        }
    });

    // Close modal on ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    const villaType = modal.id.replace('modal-', '');
                    closeModal(villaType);
                }
            });
        }
    });

    // ============================================
    // BOOKING FORM - WHATSAPP SUBMISSION
    // ============================================
    if (bookingForm) {
        // Set minimum date for check-in (today)
        const today = new Date().toISOString().split('T')[0];
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');

        if (checkinInput) checkinInput.setAttribute('min', today);
        if (checkoutInput) checkoutInput.setAttribute('min', today);

        // Update checkout min date when check-in changes
        if (checkinInput && checkoutInput) {
            checkinInput.addEventListener('change', function () {
                const checkinDate = new Date(this.value);
                checkinDate.setDate(checkinDate.getDate() + 1);
                const minCheckout = checkinDate.toISOString().split('T')[0];
                checkoutInput.setAttribute('min', minCheckout);

                // Clear checkout if it's before new minimum
                if (checkoutInput.value && checkoutInput.value < minCheckout) {
                    checkoutInput.value = '';
                }
            });
        }

        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const villaType = document.getElementById('villaType').value || 'Not specified';
            const guests = document.getElementById('guests').value;
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name || !phone || !email || !checkin || !checkout) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Check-in/out date validation
            if (new Date(checkout) <= new Date(checkin)) {
                alert('Check-out date must be after check-in date.');
                return;
            }

            // Format dates nicely
            const formatDate = (dateStr) => {
                const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
                return new Date(dateStr).toLocaleDateString('en-IN', options);
            };

            // Construct WhatsApp message
            const whatsappMessage = `Hi Sacred Grove Resort Sohra,

I'd like to make a booking inquiry:

📋 *Guest Details*
• Name: ${name}
• Phone: ${phone}
• Email: ${email}

📅 *Stay Details*
• Check-in: ${formatDate(checkin)}
• Check-out: ${formatDate(checkout)}
• Villa Preference: ${villaType}
• Number of Guests: ${guests}

${message ? `💬 *Special Requests*\n${message}` : ''}

Looking forward to your response!`;

            // Encode and open WhatsApp
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/918413804402?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');
        });
    }

    // ============================================
    // INTERSECTION OBSERVER - REVEAL ANIMATIONS
    // ============================================
    function initRevealAnimations() {
        // Add reveal class to sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.add('reveal');
        });

        // Add stagger class to grids
        const staggerElements = document.querySelectorAll('.detox-grid, .villas-grid, .bento-grid, .experiences-timeline, .nearby-grid');
        staggerElements.forEach(el => {
            el.classList.add('reveal-stagger');
        });

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
            observer.observe(el);
        });
    }

    // Only init animations if user hasn't set reduced motion preference
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        initRevealAnimations();
    }

    // ============================================
    // IMAGE LOADING ENHANCEMENT
    // ============================================
    function handleImageLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');

        images.forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', function () {
                    this.classList.add('loaded');
                });

                // Handle error - set a placeholder background
                img.addEventListener('error', function () {
                    this.style.background = 'linear-gradient(135deg, #e8ebe9 0%, #d4c4a8 100%)';
                });
            }
        });
    }

    handleImageLoading();

    // ============================================
    // GALLERY FILTER
    // ============================================
    function initGalleryFilter() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (filterButtons.length === 0 || galleryItems.length === 0) return;

        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active to clicked button
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }

    initGalleryFilter();

    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    console.log('🌿 Sacred Grove Resort Sohra - Website loaded successfully');
    console.log('📍 Raitkteng Sohra, East Khasi Hills, Meghalaya');
    console.log('📞 +91 84138 04402 | frontdesk@sacredgrove.co.in');

})();
