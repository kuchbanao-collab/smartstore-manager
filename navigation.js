// navigation.js - Handles navigation between pages

// Function to load content into the main area
function loadPage(pageName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // In a real application, this would fetch the HTML content
    // For this demo, we'll redirect to the actual page
    window.location.href = pageName + '.html';
}

// Add event listeners to navigation links when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Skip the Dashboard link as it's the main page
        if (!link.querySelector('i.fa-home')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const pageName = this.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
                loadPage(pageName);
            });
        }
    });
    
    // Set active page based on current URL
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage && currentPage !== 'index.html') {
        const pageName = currentPage.replace('.html', '');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
});