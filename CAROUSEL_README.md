# 📸 Image Carousel Component

A **production-ready, responsive, Pinterest-style image carousel** built with vanilla HTML, CSS, and JavaScript. No dependencies, fully accessible, and easy to customize.

## 🎯 Features

- ✅ **Autoplay** - Automatic slide cycling (3.5s per slide, pause on hover/touch)
- ✅ **Touch Swipe** - Swipe left/right gestures on mobile
- ✅ **Keyboard Navigation** - Arrow keys to navigate
- ✅ **Infinite Loop** - Seamlessly loops between slides
- ✅ **Progress Bar** - Visual autoplay countdown indicator
- ✅ **Lazy Loading** - Efficient image preloading
- ✅ **Responsive** - Automatically adapts to mobile, tablet, desktop
- ✅ **Accessible** - ARIA labels, alt text, respects `prefers-reduced-motion`
- ✅ **Themeable** - CSS custom properties for easy customization
- ✅ **No Dependencies** - Pure vanilla JavaScript, no frameworks required

## 📁 Files Included

| File | Purpose | Size |
|------|---------|------|
| `image-carousel-component.html` | Self-contained demo with all code + sample data | ~12 KB |
| `carousel-component.css` | Modular CSS stylesheet | ~6 KB |
| `carousel-component.js` | JavaScript carousel class | ~8 KB |
| `INTEGRATION_GUIDE.html` | Comprehensive integration guide + API reference | ~20 KB |
| `README.md` | This file | - |

## 🚀 Quick Start

### 1. Add CSS & JavaScript
```html
<head>
    <link rel="stylesheet" href="carousel-component.css">
</head>

<body>
    <!-- Your carousel HTML here (see step 2) -->

    <script src="carousel-component.js"></script>
</body>
```

### 2. Add HTML Structure
```html
<div class="image-carousel-wrapper">
    <h1 class="carousel-section-title">Your Gallery Title</h1>

    <div class="carousel-container" id="carouselContainer">
        <img id="carouselImage" src="" alt="Carousel slide" class="carousel-image" />
        
        <div class="carousel-counter">
            <span id="counterCurrent">1</span> / <span id="counterTotal">0</span>
        </div>
        
        <div class="carousel-overlay">
            <h2 class="carousel-title" id="carouselTitle">Loading...</h2>
            <p class="carousel-subtitle" id="carouselSubtitle"></p>
        </div>
        
        <button class="carousel-nav-button carousel-prev" id="carouselPrevBtn" aria-label="Previous slide">←</button>
        <button class="carousel-nav-button carousel-next" id="carouselNextBtn" aria-label="Next slide">→</button>
        
        <div class="carousel-progress" id="carouselProgress"></div>
    </div>

    <div class="carousel-indicators-container" id="carouselIndicators"></div>
</div>
```

### 3. Initialize with Your Data
```javascript
const galleryData = [
    {
        image: "images/photo-1.jpg",
        title: "Beautiful Title",
        subtitle: "Optional description"
    },
    {
        image: "images/photo-2.jpg",
        title: "Another Slide",
        subtitle: "More description"
    },
    // ... more slides
];

const carousel = new ImageCarousel(galleryData);
```

## 📊 Data Structure

Each slide must be an object with this structure:

```javascript
{
    image: "string",    // ✅ Required - Image URL (absolute or relative)
    title: "string",    // ✅ Required - Slide title (shown in overlay)
    subtitle: "string"  // ❌ Optional - Slide subtitle/description
}
```

## 🎨 Customization

### Change Colors with CSS Variables
Edit `carousel-component.css` at the top:

```css
:root {
    --carousel-bg: #070910;           /* Background */
    --carousel-text-primary: #f5f7ff; /* Main text */
    --carousel-accent: #7c5cff;       /* Primary color */
    --carousel-accent-cyan: #22e6c7;  /* Secondary color */
    /* ... other variables ... */
}
```

### Adjust Autoplay Speed
Edit `carousel-component.js` (~line 90):

```javascript
const duration = 3500; // milliseconds (3.5 seconds)
```

### Change Image Aspect Ratio
Edit `carousel-component.css` (~line 100):

```css
.carousel-container {
    aspect-ratio: 16 / 9;  /* 16:9 (default) */
    /* Try: 4/3, 1/1 (square), 16/10, 3/2 */
}
```

## 🛠️ API Reference

### Constructor
```javascript
new ImageCarousel(data, containerSelector)
```
- **data** - Array of slide objects
- **containerSelector** - CSS selector (optional, default: `#carouselContainer`)

### Methods
```javascript
carousel.next()              // Go to next slide
carousel.prev()              // Go to previous slide
carousel.goToSlide(index)    // Jump to specific slide (0-indexed)
carousel.startAutoplay()     // Start automatic cycling
carousel.stopAutoplay()      // Stop automatic cycling
```

## 💻 Usage Examples

### Portfolio Projects Gallery
```javascript
const projects = [
    {
        image: "images/project-1.jpg",
        title: "Homestead Glow",
        subtitle: "Premium Shopify Store"
    },
    {
        image: "images/project-2.jpg",
        title: "Manyara Tours",
        subtitle: "WordPress Website"
    }
];

const carousel = new ImageCarousel(projects);
```

### Load Data from Server
```javascript
fetch('/api/gallery-slides')
    .then(res => res.json())
    .then(data => new ImageCarousel(data))
    .catch(err => console.error(err));
```

### Custom Controls
```javascript
const carousel = new ImageCarousel(galleryData);

document.getElementById('customPrev').addEventListener('click', () => carousel.prev());
document.getElementById('customNext').addEventListener('click', () => carousel.next());
```

## 📱 Responsive Breakpoints

The carousel automatically adapts to different screen sizes:

- **Desktop** (1200px+): Full featured with all controls
- **Tablet** (768px-1200px): Reduced button size, optimized spacing
- **Mobile** (480px-768px): Touch-friendly, square aspect ratio
- **Small Mobile** (< 480px): Compact layout for small screens

## ♿ Accessibility Features

- **ARIA Labels** - Buttons have descriptive labels for screen readers
- **Alt Text** - All images have proper alt text
- **Keyboard Navigation** - Full keyboard support (arrow keys)
- **Reduced Motion** - Respects `prefers-reduced-motion` system preference
- **Touch Support** - Full touch gesture support for mobile
- **Focus States** - Proper focus indicators on interactive elements

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| IE 11 | Any | ⚠️ Limited support |

## 📦 Performance

- **Total Size**: ~14 KB (unminified)
- **Minified**: ~8 KB
- **Gzipped**: ~4 KB
- **No Dependencies**: Pure vanilla JavaScript
- **Lazy Loading**: Images preload only when needed
- **GPU Accelerated**: Uses CSS transforms for smooth animations

## 🎯 Common Use Cases

1. **Portfolio Projects** - Showcase your work with descriptions
2. **Product Gallery** - E-commerce product images
3. **Blog Slider** - Featured blog posts
4. **Portfolio Images** - Client work examples
5. **Case Studies** - Before/after comparisons
6. **Team Photos** - Team member showcase
7. **Event Photos** - Event or project gallery

## 🔧 Troubleshooting

### Carousel won't initialize
- Check that all required HTML elements exist with correct IDs
- Open browser console (F12) to check for errors
- Verify `carousel-component.js` is loaded

### Images not loading
- Verify image paths are correct (relative or absolute)
- Check network tab in DevTools for 404 errors
- Use absolute URLs for external images

### Autoplay not working
- Check browser's autoplay policy (some browsers restrict it)
- Verify user hasn't enabled `prefers-reduced-motion`
- Check console for JavaScript errors

### Swipe not working on mobile
- Ensure no other libraries are blocking touch events
- Test with minimum 50px swipe distance
- Check browser console for touch event errors

## 📝 Implementation Checklist

- [ ] Copy `carousel-component.css` to your project
- [ ] Copy `carousel-component.js` to your project
- [ ] Link CSS in HTML `<head>`
- [ ] Link JS before closing `</body>`
- [ ] Add carousel HTML structure to your page
- [ ] Prepare image files and data array
- [ ] Customize colors using CSS variables
- [ ] Initialize with `new ImageCarousel(data)`
- [ ] Test on desktop, tablet, and mobile
- [ ] Test keyboard navigation (arrow keys)
- [ ] Test touch swipe (on mobile)
- [ ] Verify autoplay works
- [ ] Test accessibility (screen reader, keyboard-only)

## 🎓 Learning Resources

- See `INTEGRATION_GUIDE.html` for detailed API documentation
- Check code comments in `carousel-component.js` for implementation details
- Review `carousel-component.css` for customization options
- Open `image-carousel-component.html` for a working demo

## 💡 Tips & Best Practices

1. **Optimize Images** - Use optimized images (compressed, appropriate size)
2. **Lazy Load** - The component preloads images efficiently
3. **Test Touch** - Always test swipe gestures on real mobile devices
4. **Accessibility** - Include descriptive titles and subtitles
5. **Performance** - Monitor performance with large number of slides
6. **Mobile First** - Design with mobile experience in mind
7. **SEO** - Ensure images have proper alt text for search engines

## 📄 License

This component is provided as-is for use in your portfolio. Feel free to customize and redistribute.

## 🤝 Support

For questions or issues:
1. Check `INTEGRATION_GUIDE.html` for detailed documentation
2. Review code comments in `carousel-component.js`
3. Check browser console (F12) for error messages
4. Test with the sample `image-carousel-component.html` file

---

**Built with ❤️ using vanilla JavaScript, HTML, and CSS**  
No frameworks. No dependencies. Pure web standards.
