// Global variables for managing the image slider
let currentSlide = 0;
let slides, totalSlides, sliderInterval;

// Initialize the slider on page load
function initSlider() {
    slides = document.querySelectorAll('.slide');
    totalSlides = slides.length;
    if (totalSlides > 0) {
        sliderInterval = setInterval(nextSlide, 5000); // Auto-slide every 5 seconds
    }
}

// Display the specified slide by translating the slider container
function showSlide(index) {
    const slider = document.querySelector('.slider');
    if (slider) {
        slider.style.transform = `translateX(-${index * 100}%)`;
    }
    updateDots(index);
}

// Update the active state of slider dots based on current slide
function updateDots(index) {
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Navigate to a specific slide
function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Move to the next slide in the carousel
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Move to the previous slide in the carousel
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Display today's date in a formatted string
function displayTodayDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = today.toLocaleDateString('en-US', options);
    const dateElement = document.getElementById('today-date');
    if (dateElement) {
        dateElement.innerHTML = `<h3>${dateStr}</h3>`;
    }
}

// Load and display the special note from localStorage
function loadSpecialNote() {
    const specialNote = localStorage.getItem('specialNote') || 'No special note today.';
    const specialElement = document.getElementById('special-note');
    if (specialElement) {
        specialElement.textContent = specialNote;
    }
}

// Load and display blogs from localStorage with a loading simulation
function loadBlogs() {
    const loading = document.getElementById('blog-loading');
    const blogList = document.getElementById('blog-list');
    if (loading) loading.style.display = 'block';
    if (blogList) blogList.style.display = 'none';

    setTimeout(() => { // Simulate loading time for better UX
        const blogs = JSON.parse(localStorage.getItem('blogs')) || [];
        if (blogList) {
            const existingBlogs = blogList.querySelectorAll('.blog-post');
            existingBlogs.forEach(b => b.remove()); // Remove dynamically added blogs, keep static ones
            blogs.slice(0, 3).forEach(blog => { // Display up to 3 latest blogs
                const blogDiv = document.createElement('div');
                blogDiv.className = 'blog-post';
                blogDiv.innerHTML = `
                    <h3>${blog.title}</h3>
                    <p>${blog.content.substring(0, 100)}...</p>
                    <a href="#">Read More</a>
                `;
                blogList.appendChild(blogDiv);
            });
            blogList.style.display = 'block';
        }
        if (loading) loading.style.display = 'none';
    }, 500);
}

// Toggle the mobile navigation menu visibility
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    const hamburger = document.querySelector('.hamburger');
    menu.classList.toggle('active');
    if (hamburger) {
        hamburger.classList.toggle('active');
    }
}

// Initialize page functionality when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    displayTodayDate();
    loadSpecialNote();
    loadBlogs();
    initSlider();
});