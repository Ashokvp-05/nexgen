// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Scroll Reveal Animations ---
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', reveal);

// Trigger initial check for visible elements
document.addEventListener('DOMContentLoaded', () => {
    reveal();
});

// --- Mobile Menu Placeholder (Optional enhancement) ---
const menuBtn = document.querySelector('.menu-btn');
const menuIcon = document.querySelector('.menu-btn i');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-times');
    });
}

// Close menu when link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuIcon.classList.add('fa-bars');
        menuIcon.classList.remove('fa-times');
    });
});

// --- Contact Form Handling (AJAX Submission) ---
const contactFormDiv = document.querySelector('.contact-form');
const contactFormBtn = contactFormDiv.querySelector('button');

if (contactFormBtn) {
    contactFormBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        const contactName = document.querySelector('input[placeholder="Your Name"]');
        const contactEmail = document.querySelector('input[placeholder="Your Email"]');
        const contactMessage = document.querySelector('textarea[placeholder="Your Message"]');
        
        const name = contactName.value;
        const email = contactEmail.value;
        const message = contactMessage.value;

        if (name && email && message) {
            // Visual feedback
            contactFormBtn.textContent = 'Sending...';
            contactFormBtn.disabled = true;

            try {
                const response = await fetch('https://formspree.io/f/xgopanbp', {
                    method: 'POST',
                    body: JSON.stringify({ name, email, message }),
                    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
                });

                if (response.ok) {
                    alert('Success! Your message has been sent directly to our team.');
                    // Reset form
                    contactName.value = '';
                    contactEmail.value = '';
                    contactMessage.value = '';
                } else {
                    alert('Oops! There was a problem sending your message. Please try the email details above.');
                }
            } catch (error) {
                alert('Connection error. Please use the contact details provided in the banner above.');
            } finally {
                contactFormBtn.textContent = 'Send Message';
                contactFormBtn.disabled = false;
            }
        } else {
            alert('Please fill in all the fields before sending.');
        }
    });
}
