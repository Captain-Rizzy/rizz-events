/* ========================================
   RIZZ EVENTS - INTERACTIVE FUNCTIONALITY
   ======================================== */

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navigation menu section buttons
document.querySelectorAll('.nav-link').forEach(button => {
    button.addEventListener('click', function () {
        const section = this.getAttribute('data-section');
        const sectionElement = document.getElementById(section);
        if (sectionElement) {
            sectionElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Ticket Preview Functionality
function updateTicketPreview() {
    const companyName = document.getElementById('companyName').value || 'Company';
    const eventName = document.getElementById('eventName').value || 'Event';
    const brandColor = document.getElementById('brandColor').value || '#0066cc';
    const attendeeName = document.getElementById('attendeeName').value || 'Attendee';

    // Update ticket content
    document.getElementById('ticketCompany').textContent = companyName;
    document.getElementById('ticketEvent').textContent = eventName;
    document.getElementById('ticketAttendeeName').textContent = attendeeName;

    // Update ticket header background color
    const ticketHeader = document.getElementById('ticketHeader');
    ticketHeader.style.background = `linear-gradient(135deg, ${brandColor}, ${adjustBrightness(brandColor, -20)})`;

    // Update ticket background
    const ticket = document.getElementById('ticketPreview');
    ticket.style.background = `linear-gradient(135deg, ${brandColor}, ${adjustBrightness(brandColor, -20)})`;

    // Update company logo initials
    const initials = companyName.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
    document.querySelector('.ticket-logo').textContent = initials;
}

// Helper function to adjust color brightness
function adjustBrightness(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
        company: document.querySelector('input[name="company"]').value,
        name: document.querySelector('input[name="name"]').value,
        email: document.querySelector('input[name="email"]').value,
        phone: document.querySelector('input[name="phone"]').value,
        eventType: document.querySelector('select[name="eventType"]').value,
        attendees: document.querySelector('input[name="attendees"]').value,
        message: document.querySelector('textarea[name="message"]').value,
    };

    // Validate form
    if (!formData.company || !formData.name || !formData.email || !formData.eventType) {
        alert('Please fill in all required fields.');
        return;
    }

    // Log form data (in a real application, this would be sent to a server)
    console.log('Form submitted with data:', formData);

    // Show success message
    showSuccessMessage();

    // Reset form
    this.reset();
});

// Success message display
function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            background-color: #d4edda;
            color: #155724;
            padding: 1rem;
            border-radius: 6px;
            margin-bottom: 1rem;
            border: 1px solid #c3e6cb;
        ">
            <strong>✓ Success!</strong> Your message has been received. We'll get back to you shortly.
        </div>
    `;
    form.parentElement.insertBefore(successMessage, form);

    // Remove success message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// Pricing card interaction
document.querySelectorAll('.pricing-card .btn').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const pricingCard = this.closest('.pricing-card');
        const planName = pricingCard.querySelector('h3').textContent;

        // Scroll to contact form
        const contactSection = document.getElementById('contact');
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Pre-fill event type if applicable
        const eventTypeSelect = document.querySelector('select[name="eventType"]');
        if (eventTypeSelect) {
            // You can add logic here to pre-select based on plan
            console.log('Selected plan:', planName);
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards, portfolio items, and pricing cards
document.querySelectorAll('.service-card, .portfolio-item, .pricing-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// Navbar sticky behavior with shadow
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Initialize ticket preview on page load
window.addEventListener('load', function () {
    updateTicketPreview();
});

// Real-time ticket preview updates
document.getElementById('companyName').addEventListener('input', updateTicketPreview);
document.getElementById('eventName').addEventListener('input', updateTicketPreview);
document.getElementById('brandColor').addEventListener('input', updateTicketPreview);
document.getElementById('attendeeName').addEventListener('input', updateTicketPreview);

// Keyboard shortcuts
document.addEventListener('keydown', function (e) {
    // Ctrl/Cmd + K to focus on first form field
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('input[name="company"]').focus();
    }
});

// Analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    console.log('Event tracked:', eventName, eventData);
    // In a real application, this would send data to an analytics service
}

// Track when users interact with key elements
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function () {
        const buttonText = this.textContent;
        trackEvent('button_click', { button: buttonText });
    });
});

// Mobile menu toggle (for future implementation)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Responsive navbar for mobile
function handleResponsiveNavbar() {
    const navContainer = document.querySelector('.nav-container');
    const navMenu = document.querySelector('.nav-menu');

    if (window.innerWidth <= 768) {
        // Mobile view - could add hamburger menu here
        if (!document.querySelector('.hamburger-menu')) {
            const hamburger = document.createElement('button');
            hamburger.className = 'hamburger-menu';
            hamburger.innerHTML = '☰';
            hamburger.addEventListener('click', toggleMobileMenu);
            // navContainer.appendChild(hamburger);
        }
    }
}

// Call on load and resize
window.addEventListener('load', handleResponsiveNavbar);
window.addEventListener('resize', handleResponsiveNavbar);

// Countdown timer (example for event date)
function initializeCountdown() {
    const eventDate = new Date('2026-06-15T09:00:00').getTime();

    const countdownInterval = setInterval(function () {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            console.log('Event has started!');
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Log countdown (you can display this in the UI if needed)
        console.log(`Countdown: ${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);
}

// Initialize countdown on page load
window.addEventListener('load', initializeCountdown);

// Utility function to copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Text copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Export ticket as image (placeholder)
function downloadTicket() {
    const ticket = document.getElementById('ticketPreview');
    console.log('Download ticket functionality - would use html2canvas or similar library');
    // In a real application, you would use a library like html2canvas to convert the ticket to an image
}

// Form validation helper
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Add real-time validation to contact form
document.querySelector('input[name="email"]').addEventListener('blur', function () {
    if (this.value && !validateEmail(this.value)) {
        this.style.borderColor = '#e74c3c';
    } else {
        this.style.borderColor = '#ecf0f1';
    }
});

document.querySelector('input[name="phone"]').addEventListener('blur', function () {
    if (this.value && !validatePhone(this.value)) {
        this.style.borderColor = '#e74c3c';
    } else {
        this.style.borderColor = '#ecf0f1';
    }
});

// Log page analytics
console.log('Rizz Events website loaded successfully');
console.log('Version: 1.0.0');
console.log('Last updated: May 2026');
