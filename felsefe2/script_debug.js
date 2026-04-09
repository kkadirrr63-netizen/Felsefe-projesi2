// Debug script - Minimal functionality
console.log("Felsefe Portal Debug Script Loaded");

// Basic navigation
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Loaded");
    
    // Test basic functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            console.log("Menu toggled");
        });
    }
    
    console.log("Debug script initialized successfully");
});
