/*
========================================
Turkish Travel Website - Professional JavaScript
Author: Yazen Emino
All features with Turkish language support
========================================
*/

(function() {
    'use strict';

    // ===== DOM Ready Function =====
    function domReady(fn) {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            setTimeout(fn, 1);
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }

    // ===== Main Initialization =====
    domReady(function() {
        initImageErrorHandling();
        initMobileMenu();
        initSlider();
        initCarousel();
        initSmoothScroll();
        initScrollEffects();
        initFormValidation();
        initAnimations();
        initHeaderScroll();
        initImageLazyLoad();
        initBackToTop();
        initTooltips();
        initCounters();
        initFeatureAnimations();
    });

    // ===== Image Error Handling =====
    function initImageErrorHandling() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Check if image exists
            if (!img.src || img.src === '' || img.src === window.location.href) {
                handleImageError(img);
            }
            
            // Add error event listener
            img.addEventListener('error', function() {
                // Special handling for footer logo
                if (this.classList.contains('logo-img') && this.closest('.footer-logo')) {
                    const logoText = this.nextElementSibling;
                    if (logoText && logoText.classList.contains('logo-text')) {
                        this.style.display = 'none';
                        logoText.style.display = 'block';
                    }
                } else {
                    handleImageError(this);
                }
            });
            
            // Add load event listener
            img.addEventListener('load', function() {
                this.style.opacity = '1';
                this.style.display = 'block';
                // Ensure footer logo is visible
                if (this.classList.contains('logo-img') && this.closest('.footer-logo')) {
                    this.style.display = 'block !important';
                    this.style.visibility = 'visible';
                    this.style.opacity = '1';
                }
            });
        });
        
        // Ensure footer logos are visible after page load
        setTimeout(() => {
            const footerLogos = document.querySelectorAll('.footer-logo img.logo-img');
            footerLogos.forEach(logo => {
                if (logo.complete && logo.naturalHeight !== 0) {
                    logo.style.display = 'block';
                    logo.style.visibility = 'visible';
                    logo.style.opacity = '1';
                }
            });
        }, 500);
    }
    
    function handleImageError(img) {
        const alt = img.alt || 'Image';
        const width = img.width || 400;
        const height = img.height || 300;
        
        // Create placeholder SVG
        const svg = `data:image/svg+xml,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
                <rect fill="#E30A17" width="100%" height="100%"/>
                <text fill="#fff" font-family="Arial, sans-serif" font-size="20" font-weight="bold" 
                      x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">
                    ${alt}
                </text>
            </svg>
        `)}`;
        
        img.src = svg;
        img.style.background = 'linear-gradient(135deg, #E30A17 0%, #C1050F 100%)';
        img.style.color = '#fff';
        img.style.display = 'flex';
        img.style.alignItems = 'center';
        img.style.justifyContent = 'center';
    }

    // ===== Mobile Menu Toggle =====
    function initMobileMenu() {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '<i class="fa fa-bars"></i>';
        menuToggle.setAttribute('aria-label', 'Menüyü Aç/Kapat');
        menuToggle.setAttribute('type', 'button');
        
        const mainMenu = document.querySelector('.main-menu');
        if (mainMenu) {
            const menuList = mainMenu.querySelector('ul');
            if (menuList) {
                // Add toggle button before menu
                mainMenu.insertBefore(menuToggle, menuList);
                
                // Create mobile menu wrapper
                const mobileMenuWrapper = document.createElement('div');
                mobileMenuWrapper.className = 'mobile-menu-wrapper';
                
                // Add close button
                const closeBtn = document.createElement('button');
                closeBtn.className = 'mobile-menu-close';
                closeBtn.innerHTML = '<i class="fa fa-times"></i>';
                closeBtn.setAttribute('aria-label', 'Menüyü Kapat');
                closeBtn.setAttribute('type', 'button');
                
                // Create header for mobile menu
                const menuHeader = document.createElement('div');
                menuHeader.className = 'mobile-menu-header';
                menuHeader.innerHTML = '<span>Türkiye Seyahat</span>';
                menuHeader.appendChild(closeBtn);
                
                const menuContent = document.createElement('div');
                menuContent.className = 'mobile-menu-content';
                menuContent.appendChild(menuList.cloneNode(true));
                
                mobileMenuWrapper.appendChild(menuHeader);
                mobileMenuWrapper.appendChild(menuContent);
                document.body.appendChild(mobileMenuWrapper);
                
                // Function to open menu
                function openMenu() {
                    menuToggle.classList.add('active');
                    mobileMenuWrapper.classList.add('active');
                    document.body.classList.add('menu-open');
                    document.body.style.overflow = 'hidden';
                    menuToggle.querySelector('i').className = 'fa fa-times';
                }
                
                // Function to close menu
                function closeMenu() {
                    menuToggle.classList.remove('active');
                    mobileMenuWrapper.classList.remove('active');
                    document.body.classList.remove('menu-open');
                    document.body.style.overflow = '';
                    menuToggle.querySelector('i').className = 'fa fa-bars';
                }
                
                // Toggle functionality
                menuToggle.addEventListener('click', function(e) {
                    e.stopPropagation();
                    if (this.classList.contains('active')) {
                        closeMenu();
                    } else {
                        openMenu();
                    }
                });
                
                // Close button functionality
                closeBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    closeMenu();
                });
                
                // Close menu when clicking on overlay
                mobileMenuWrapper.addEventListener('click', function(e) {
                    if (e.target === mobileMenuWrapper) {
                        closeMenu();
                    }
                });
                
                // Close menu when clicking on menu links
                const menuLinks = mobileMenuWrapper.querySelectorAll('a');
                menuLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        setTimeout(closeMenu, 300);
                    });
                });
                
                // Close menu when clicking outside
                document.addEventListener('click', function(e) {
                    if (!mainMenu.contains(e.target) && 
                        !mobileMenuWrapper.contains(e.target) && 
                        mobileMenuWrapper.classList.contains('active')) {
                        closeMenu();
                    }
                });
                
                // Close menu on ESC key
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && mobileMenuWrapper.classList.contains('active')) {
                        closeMenu();
                    }
                });
            }
        }
    }

    // ===== Hero Slider =====
    function initSlider() {
        const slider = document.querySelector('.flexslider');
        if (!slider) return;
        
        const slides = slider.querySelectorAll('.slides > li');
        if (slides.length === 0) return;
        
        let currentSlide = 0;
        let slideInterval;
        
        // Initialize slides
        slides.forEach((slide, i) => {
            slide.style.position = 'relative';
            slide.style.display = i === 0 ? 'block' : 'none';
            slide.style.opacity = i === 0 ? '1' : '0';
            slide.style.transition = 'opacity 1s ease-in-out';
        });
        
        // Create navigation buttons
        const prevBtn = document.createElement('a');
        prevBtn.className = 'flex-prev';
        prevBtn.innerHTML = '<i class="fa fa-chevron-left"></i>';
        prevBtn.setAttribute('aria-label', 'Önceki Slayt');
        prevBtn.href = '#';
        
        const nextBtn = document.createElement('a');
        nextBtn.className = 'flex-next';
        nextBtn.innerHTML = '<i class="fa fa-chevron-right"></i>';
        nextBtn.setAttribute('aria-label', 'Sonraki Slayt');
        nextBtn.href = '#';
        
        slider.appendChild(prevBtn);
        slider.appendChild(nextBtn);
        
        // Show slide function (no auto-play)
        function showSlide(index) {
            slides.forEach((slide, i) => {
                if (i === index) {
                    slide.style.display = 'block';
                    setTimeout(() => {
                        slide.style.opacity = '1';
                    }, 10);
                } else {
                    slide.style.opacity = '0';
                    setTimeout(() => {
                        if (i !== index) {
                            slide.style.display = 'none';
                        }
                    }, 1000);
                }
            });
        }
        
        // Navigation handlers (manual only, no auto-play)
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
        
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });
        
        // No auto-play - slider only changes when user clicks navigation buttons
    }

    // ===== Destinations Animation =====
    function initCarousel() {
        const destinations = document.querySelectorAll('.destinations-section .list-item');
        if (destinations.length === 0) return;
        
        // Animate destinations on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        destinations.forEach((item) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease';
            observer.observe(item);
        });
    }

    // ===== Smooth Scroll =====
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===== Scroll Effects =====
    function initScrollEffects() {
        const header = document.querySelector('.site-header');
        if (!header) return;
        
        let lastScroll = 0;
        const scrollThreshold = 100;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            // Header background on scroll
            if (currentScroll > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    // ===== Header Scroll Effect =====
    function initHeaderScroll() {
        const header = document.querySelector('.main-header');
        if (!header) return;
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
                header.style.transition = 'all 0.3s ease';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
    }

    // ===== Form Validation =====
    function initFormValidation() {
        const contactForm = document.getElementById('contactform');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            let isValid = true;
            const errors = [];
            
            // Clear previous errors
            clearErrors();
            
            // Validate name
            if (!name.value.trim()) {
                showError(name, 'Lütfen adınızı ve soyadınızı giriniz');
                isValid = false;
            } else if (name.value.trim().length < 3) {
                showError(name, 'Adınız en az 3 karakter olmalıdır');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'Lütfen e-posta adresinizi giriniz');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'Lütfen geçerli bir e-posta adresi giriniz');
                isValid = false;
            }
            
            // Validate subject
            if (!subject.value.trim()) {
                showError(subject, 'Lütfen konu başlığını giriniz');
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                showError(message, 'Lütfen mesajınızı yazınız');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError(message, 'Mesajınız en az 10 karakter olmalıdır');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showSuccessMessage('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
                contactForm.reset();
            }
        });
        
        function showError(input, message) {
            input.style.borderColor = '#E30A17';
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            errorDiv.style.color = '#E30A17';
            errorDiv.style.fontSize = '12px';
            errorDiv.style.marginTop = '-15px';
            errorDiv.style.marginBottom = '15px';
            input.parentNode.appendChild(errorDiv);
        }
        
        function clearErrors() {
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.style.borderColor = '';
                const errorMsg = input.parentNode.querySelector('.error-message');
                if (errorMsg) {
                    errorMsg.remove();
                }
            });
        }
        
        function showSuccessMessage(message) {
            const successDiv = document.createElement('div');
            successDiv.className = 'success-message';
            successDiv.textContent = message;
            successDiv.style.cssText = `
                background: #4CAF50;
                color: white;
                padding: 15px 20px;
                border-radius: 5px;
                margin-bottom: 20px;
                text-align: center;
                font-weight: 600;
            `;
            contactForm.insertBefore(successDiv, contactForm.firstChild);
            
            setTimeout(() => {
                successDiv.remove();
            }, 5000);
        }
    }

    // ===== Scroll Animations =====
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe elements
        document.querySelectorAll('.list-item, .service-item, .ticket-item, .widget-item, .post-small').forEach(el => {
            observer.observe(el);
        });
    }

    // ===== Feature Box Animations =====
    function initFeatureAnimations() {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe feature boxes and testimonials
        document.querySelectorAll('.feature-box, .testimonial-box').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }

    // ===== Lazy Load Images =====
    function initImageLazyLoad() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // ===== Back to Top Button =====
    function initBackToTop() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.innerHTML = '<i class="fa fa-arrow-up"></i>';
        backToTopBtn.setAttribute('aria-label', 'Yukarı Çık');
        backToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #E30A17;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(227, 10, 23, 0.4);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(backToTopBtn);
        
        backToTopBtn.addEventListener('mouseenter', function() {
            this.style.background = '#C1050F';
            this.style.transform = 'translateY(-5px)';
        });
        
        backToTopBtn.addEventListener('mouseleave', function() {
            this.style.background = '#E30A17';
            this.style.transform = 'translateY(0)';
        });
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== Tooltips =====
    function initTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(element => {
            element.addEventListener('mouseenter', function() {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = this.dataset.tooltip;
                tooltip.style.cssText = `
                    position: absolute;
                    background: #333;
                    color: white;
                    padding: 8px 12px;
                    border-radius: 4px;
                    font-size: 12px;
                    white-space: nowrap;
                    z-index: 10000;
                    pointer-events: none;
                `;
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
                tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
                
                this._tooltip = tooltip;
            });
            
            element.addEventListener('mouseleave', function() {
                if (this._tooltip) {
                    this._tooltip.remove();
                    this._tooltip = null;
                }
            });
        });
    }

    // ===== Price Animation =====
    function animatePrice(element) {
        if (!element) return;
        
        const price = element.textContent.replace(/[^\d]/g, '');
        const targetPrice = parseInt(price);
        let currentPrice = 0;
        const increment = targetPrice / 50;
        
        const timer = setInterval(() => {
            currentPrice += increment;
            if (currentPrice >= targetPrice) {
                currentPrice = targetPrice;
                clearInterval(timer);
            }
            element.textContent = '₺' + Math.floor(currentPrice).toLocaleString('tr-TR');
        }, 30);
    }

    // ===== Counter Animation =====
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
        if (counters.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.count);
                    let current = 0;
                    const duration = 2000; // 2 seconds
                    const steps = 60;
                    const increment = target / steps;
                    const stepDuration = duration / steps;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = Math.floor(current).toLocaleString('tr-TR');
                    }, stepDuration);
                    
                    observer.unobserve(counter);
                }
            });
        }, {
            threshold: 0.5
        });
        
        counters.forEach(counter => observer.observe(counter));
    }

    // ===== Social Media Share =====
    function initSocialShare() {
        document.querySelectorAll('.social-share').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.dataset.platform;
                const url = encodeURIComponent(window.location.href);
                const title = encodeURIComponent(document.title);
                
                let shareUrl = '';
                switch(platform) {
                    case 'facebook':
                        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                        break;
                    case 'twitter':
                        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                        break;
                    case 'whatsapp':
                        shareUrl = `https://wa.me/?text=${title}%20${url}`;
                        break;
                }
                
                if (shareUrl) {
                    window.open(shareUrl, '_blank', 'width=600,height=400');
                }
            });
        });
    }

    // ===== Loading Screen =====
    function initLoadingScreen() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <p>Yükleniyor...</p>
            </div>
        `;
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            z-index: 9999;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: opacity 0.5s ease;
        `;
        
        document.body.appendChild(loader);
        
        window.addEventListener('load', function() {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 500);
        });
    }

    // Initialize loading screen
    initLoadingScreen();

})();

