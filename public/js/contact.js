const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', event => {
    event.preventDefault();

    document.getElementById('contact-message').textContent =
        'Thank you! Your demo message has been submitted.';

    contactForm.reset();
});