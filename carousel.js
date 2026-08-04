/* 3D Carousel Functionality */

const carouselContainer = document.getElementById('carouselContainer');
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselIndicators = document.getElementById('carouselIndicators');
const carouselItems = document.querySelectorAll('.carousel-item');

let currentIndex = 0;
const itemCount = carouselItems.length;
let autoplayInterval;

function startAutoplay() {
    stopAutoplay();
    autoplayInterval = window.setInterval(() => {
        nextSlide();
    }, 5000);
}

function stopAutoplay() {
    if (autoplayInterval) {
        window.clearInterval(autoplayInterval);
    }
}

// Initialize carousel
function initCarousel() {
    // Create indicator dots
    carouselItems.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        carouselIndicators.appendChild(dot);
    });

    updateCarousel();
}

// Update carousel position and visibility with CoverFlow cylindrical effect
function updateCarousel() {
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentIndex) dot.classList.add('active');
    });

    // Update item positions with CoverFlow 3D cylindrical arrangement
    carouselItems.forEach((item, index) => {
        item.className = 'carousel-item';

        let distance = index - currentIndex;
        
        // Handle circular wrapping for proper distance calculation
        if (distance > itemCount / 2) {
            distance -= itemCount;
        } else if (distance < -itemCount / 2) {
            distance += itemCount;
        }

        // Apply CoverFlow position classes (creates cylindrical surface)
        if (distance === 0) {
            item.classList.add('active');
        } else if (distance === -1 || distance === itemCount - 1) {
            item.classList.add('prev-1');
        } else if (distance === -2 || distance === itemCount - 2) {
            item.classList.add('prev-2');
        } else if (distance === -3 || distance === itemCount - 3) {
            item.classList.add('prev-3');
        } else if (distance === 1) {
            item.classList.add('next-1');
        } else if (distance === 2) {
            item.classList.add('next-2');
        } else if (distance === 3) {
            item.classList.add('next-3');
        }
    });
}

// Navigate to specific slide
function goToSlide(index) {
    currentIndex = (index + itemCount) % itemCount;
    updateCarousel();
}

// Next slide
function nextSlide() {
    currentIndex = (currentIndex + 1) % itemCount;
    updateCarousel();
}

// Previous slide
function prevSlide() {
    currentIndex = (currentIndex - 1 + itemCount) % itemCount;
    updateCarousel();
}

// Event listeners
carouselNext.addEventListener('click', () => {
    nextSlide();
    startAutoplay();
});

carouselPrev.addEventListener('click', () => {
    prevSlide();
    startAutoplay();
});

carouselContainer.addEventListener('mouseenter', stopAutoplay);
carouselContainer.addEventListener('mouseleave', startAutoplay);

// Click on carousel item to open website
carouselItems.forEach(item => {
    item.addEventListener('click', () => {
        const url = item.getAttribute('data-url');
        window.open(url, '_blank');
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    startAutoplay();
});
