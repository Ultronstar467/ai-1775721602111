```javascript
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('a'); // Get all navigation links

    // Toggle mobile navigation menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile navigation when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Mock Add to Cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            alert(`${productName} has been added to your mock cart! (This is a front-end simulation.)`);
            // In a real application, this would send an AJAX request to the backend.
        });
    });

    // Optional: Smooth scrolling for all anchor links (already handled by CSS scroll-behavior: smooth)
    // You might want JS if you need to handle specific offsets or complex scroll logic
});
```