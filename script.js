// Simple contact form handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formMessage = document.getElementById('formMessage');
    formMessage.style.color = 'green';
    formMessage.textContent = 'Thank you! Your message has been sent.';
    this.reset();
});