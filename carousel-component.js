/**
 * IMAGE CAROUSEL COMPONENT - JavaScript
 * Pinterest-style responsive image carousel
 * 
 * Usage:
 * 1. Include carousel-component.css in your HTML head
 * 2. Include this file before closing </body>
 * 3. Initialize with: new ImageCarousel(dataArray, containerSelector)
 * 
 * Data structure:
 * [
 *   { image: "url", title: "string", subtitle: "string" },
 *   { image: "url", title: "string", subtitle: "string" },
 *   ...
 * ]
 */

class ImageCarousel {
    /**
     * Constructor
     * @param {Array} data - Array of slide objects with image, title, subtitle
     * @param {String} containerSelector - CSS selector for carousel container (default: #carouselContainer)
     */
    constructor(data, containerSelector = '#carouselContainer') {
        this.data = data;
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.progressInterval = null;
        this.isHovered = false;
        this.isPlaying = false;
        this.touchStartX = 0;
        this.touchStartY = 0;

        // DOM Elements - Update these selectors if you change your HTML IDs
        this.container = document.querySelector(containerSelector);
        this.image = document.getElementById('carouselImage');
        this.title = document.getElementById('carouselTitle');
        this.subtitle = document.getElementById('carouselSubtitle');
        this.counterCurrent = document.getElementById('counterCurrent');
        this.counterTotal = document.getElementById('counterTotal');
        this.progress = document.getElementById('carouselProgress');
        this.prevBtn = document.getElementById('carouselPrevBtn');
        this.nextBtn = document.getElementById('carouselNextBtn');
        this.indicatorsContainer = document.getElementById('carouselIndicators');

        // Initialize carousel if data exists
        if (this.data && this.data.length > 0) {
            this.init();
        } else {
            console.warn('ImageCarousel: No data provided or empty data array');
        }
    }

    /**
     * Initialize carousel
     */
    init() {
        // Update total counter
        this.counterTotal.textContent = this.data.length;

        // Create indicator dots
        this.createIndicators();

        // Show first slide
        this.updateSlide(0);

        // Attach all event listeners
        this.attachEventListeners();

        // Start autoplay unless user prefers reduced motion
        if (!this.prefersReducedMotion()) {
            this.startAutoplay();
        }
    }

    /**
     * Create indicator dots for carousel navigation
     * Shows all dots if ≤8 slides, otherwise shows dots around current index with ellipsis
     */
    createIndicators() {
        this.indicatorsContainer.innerHTML = '';

        const maxDotsVisible = 8;
        const totalSlides = this.data.length;

        if (totalSlides <= maxDotsVisible) {
            // Show all dots
            this.data.forEach((_, index) => {
                this.indicatorsContainer.appendChild(this.createDot(index));
            });
        } else {
            // Show dots around current index with ellipsis
            const startIdx = Math.max(0, this.currentIndex - 3);
            const endIdx = Math.min(totalSlides - 1, this.currentIndex + 3);

            // Show first dot if not in range
            if (startIdx > 0) {
                this.indicatorsContainer.appendChild(this.createDot(0));
                if (startIdx > 1) {
                    const ellipsis = document.createElement('div');
                    ellipsis.className = 'carousel-dots-ellipsis';
                    ellipsis.textContent = '...';
                    this.indicatorsContainer.appendChild(ellipsis);
                }
            }

            // Show range dots
            for (let i = startIdx; i <= endIdx; i++) {
                this.indicatorsContainer.appendChild(this.createDot(i));
            }

            // Show last dot if not in range
            if (endIdx < totalSlides - 1) {
                if (endIdx < totalSlides - 2) {
                    const ellipsis = document.createElement('div');
                    ellipsis.className = 'carousel-dots-ellipsis';
                    ellipsis.textContent = '...';
                    this.indicatorsContainer.appendChild(ellipsis);
                }
                this.indicatorsContainer.appendChild(this.createDot(totalSlides - 1));
            }
        }
    }

    /**
     * Create individual dot element
     * @param {Number} index - Slide index
     * @returns {HTMLElement} - Dot element
     */
    createDot(index) {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === this.currentIndex) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            this.goToSlide(index);
            this.resetAutoplay();
        });
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        return dot;
    }

    /**
     * Update carousel to display specific slide
     * Handles image preloading for better performance
     * @param {Number} index - Slide index to display
     */
    updateSlide(index) {
        const slide = this.data[index];

        // Preload image before displaying
        const img = new Image();
        img.onload = () => {
            this.image.src = slide.image;
            this.image.alt = slide.title;
        };
        img.onerror = () => {
            console.warn(`ImageCarousel: Failed to load image at index ${index}: ${slide.image}`);
        };
        img.src = slide.image;

        // Update text content
        this.title.textContent = slide.title;
        this.subtitle.textContent = slide.subtitle || '';
        this.counterCurrent.textContent = index + 1;

        // Update active dot indicator
        const dots = this.indicatorsContainer.querySelectorAll('.carousel-dot');
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        dots.forEach(dot => {
            if (parseInt(dot.getAttribute('aria-label')) === index + 1) {
                dot.classList.add('active');
            }
        });
    }

    /**
     * Navigate to specific slide with circular loop
     * @param {Number} index - Target slide index
     */
    goToSlide(index) {
        this.currentIndex = (index + this.data.length) % this.data.length;
        this.updateSlide(this.currentIndex);
        this.resetAutoplay();
    }

    /**
     * Next slide
     */
    next() {
        this.goToSlide(this.currentIndex + 1);
    }

    /**
     * Previous slide
     */
    prev() {
        this.goToSlide(this.currentIndex - 1);
    }

    /**
     * Start autoplay (3.5 seconds per slide)
     * Animated progress bar shows autoplay progress
     */
    startAutoplay() {
        if (this.isPlaying) return;

        this.isPlaying = true;
        const duration = 3500; // 3.5 seconds

        this.autoplayInterval = setInterval(() => {
            if (!this.isHovered) {
                this.next();
            }
        }, duration);

        // Animate progress bar
        this.animateProgress(duration);
    }

    /**
     * Stop autoplay
     */
    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
        this.isPlaying = false;
    }

    /**
     * Reset autoplay (called when user manually navigates)
     */
    resetAutoplay() {
        this.stopAutoplay();
        if (!this.prefersReducedMotion()) {
            this.startAutoplay();
        }
    }

    /**
     * Animate progress bar during autoplay
     * @param {Number} duration - Autoplay duration in milliseconds
     */
    animateProgress(duration) {
        this.progress.style.width = '0%';
        this.progress.style.transition = `width ${duration}ms linear`;

        // Force reflow to restart animation
        setTimeout(() => {
            this.progress.style.width = '100%';
        }, 10);

        // Reset progress bar after animation completes
        if (this.progressInterval) clearInterval(this.progressInterval);
        this.progressInterval = setTimeout(() => {
            this.progress.style.width = '0%';
            this.progress.style.transition = 'none';
        }, duration);
    }

    /**
     * Check if user prefers reduced motion
     * Respects accessibility settings to disable animations
     * @returns {Boolean}
     */
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Attach all event listeners
     * Includes:
     * - Navigation button clicks
     * - Hover/touch pause autoplay
     * - Swipe gestures for mobile
     * - Keyboard arrow key navigation
     */
    attachEventListeners() {
        // ========== NAVIGATION BUTTONS ==========
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // ========== AUTOPLAY PAUSE ON HOVER (Desktop) ==========
        this.container.addEventListener('mouseenter', () => {
            this.isHovered = true;
            this.stopAutoplay();
        });
        this.container.addEventListener('mouseleave', () => {
            this.isHovered = false;
            this.resetAutoplay();
        });

        // ========== AUTOPLAY PAUSE ON TOUCH (Mobile) ==========
        this.container.addEventListener('touchstart', () => {
            this.isHovered = true;
            this.stopAutoplay();
        });
        this.container.addEventListener('touchend', () => {
            this.isHovered = false;
            this.resetAutoplay();
        });

        // ========== SWIPE GESTURES FOR MOBILE ==========
        this.container.addEventListener(
            'touchstart',
            (e) => {
                this.touchStartX = e.touches[0].clientX;
                this.touchStartY = e.touches[0].clientY;
            },
            false
        );

        this.container.addEventListener(
            'touchend',
            (e) => {
                const touchEndX = e.changedTouches[0].clientX;
                const touchEndY = e.changedTouches[0].clientY;

                // Calculate swipe distance
                const diffX = this.touchStartX - touchEndX;
                const diffY = this.touchStartY - touchEndY;

                // Only register horizontal swipe (threshold: 50px)
                // This prevents accidental swipes from vertical scrolling
                if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                    if (diffX > 0) {
                        // Swiped left → next slide
                        this.next();
                    } else {
                        // Swiped right → previous slide
                        this.prev();
                    }
                }
            },
            false
        );

        // ========== KEYBOARD NAVIGATION ==========
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
    }
}

/**
 * Export for use in other JavaScript modules (optional)
 * Allows usage like: const carousel = new ImageCarousel(data);
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageCarousel;
}
