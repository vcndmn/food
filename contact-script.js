// Contact Page Specific JavaScript

// Reservation Form Handler
class ReservationForm {
    constructor() {
        this.form = document.getElementById('reservationForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupDateRestrictions();
            this.setupTimeOptions();
        }
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(fieldName)} is required`;
        }

        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Date validation
        if (fieldName === 'date' && value) {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Please select a future date';
            }
        }

        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    getFieldLabel(fieldName) {
        const labels = {
            firstName: 'First Name',
            lastName: 'Last Name',
            email: 'Email',
            phone: 'Phone',
            date: 'Date',
            time: 'Time',
            guests: 'Number of Guests'
        };
        return labels[fieldName] || fieldName;
    }

    showFieldValidation(field, isValid, errorMessage) {
        this.clearFieldError(field);
        
        if (!isValid) {
            field.classList.add('error');
            
            const errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.textContent = errorMessage;
            errorElement.style.cssText = `
                color: #e74c3c;
                font-size: 0.85rem;
                margin-top: 0.25rem;
                animation: slideDown 0.3s ease-out;
            `;
            
            field.parentNode.appendChild(errorElement);
        } else {
            field.classList.add('valid');
        }
    }

    clearFieldError(field) {
        field.classList.remove('error', 'valid');
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission();
        });
    }

    async handleFormSubmission() {
        // Validate all fields
        const inputs = this.form.querySelectorAll('input[required], select[required]');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            this.showNotification('Please correct the errors above', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        try {
            // Simulate form submission (replace with actual API call)
            await this.submitReservation();
            
            this.showNotification('Reservation submitted successfully! We\'ll contact you soon to confirm.', 'success');
            this.form.reset();
            this.clearAllFieldStates();
            
        } catch (error) {
            this.showNotification('There was an error submitting your reservation. Please try again.', 'error');
        } finally {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }

    async submitReservation() {
        const formData = new FormData(this.form);
        const reservationData = Object.fromEntries(formData.entries());
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Log reservation data (replace with actual API call)
        console.log('Reservation Data:', reservationData);
        
        // Simulate occasional error for demo
        if (Math.random() < 0.1) {
            throw new Error('Simulated API error');
        }
    }

    setupDateRestrictions() {
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date();
            const maxDate = new Date();
            maxDate.setMonth(maxDate.getMonth() + 3); // 3 months in advance
            
            dateInput.min = today.toISOString().split('T')[0];
            dateInput.max = maxDate.toISOString().split('T')[0];
        }
    }

    setupTimeOptions() {
        const timeSelect = document.getElementById('time');
        const dateInput = document.getElementById('date');
        
        if (timeSelect && dateInput) {
            dateInput.addEventListener('change', () => {
                this.updateTimeOptions(dateInput.value);
            });
        }
    }

    updateTimeOptions(selectedDate) {
        const timeSelect = document.getElementById('time');
        const selectedDateObj = new Date(selectedDate);
        const dayOfWeek = selectedDateObj.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
        
        // Clear existing options except the first one
        while (timeSelect.children.length > 1) {
            timeSelect.removeChild(timeSelect.lastChild);
        }
        
        // Add time options based on day
        const timeOptions = isWeekend ? 
            ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'] :
            ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
        
        timeOptions.forEach(time => {
            const option = document.createElement('option');
            option.value = time;
            option.textContent = this.formatTime(time);
            timeSelect.appendChild(option);
        });
    }

    formatTime(time) {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    }

    clearAllFieldStates() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            this.clearFieldError(input);
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        const bgColor = type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${bgColor};
            color: white;
            border-radius: var(--border-radius);
            padding: 1rem 1.5rem;
            box-shadow: var(--shadow-heavy);
            z-index: 1000;
            max-width: 400px;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// FAQ Accordion Controller
class FAQController {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                this.toggleFAQ(item);
            });
        });
    }

    toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        this.faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    }
}

// Contact Card Interactions
class ContactCardController {
    constructor() {
        this.contactCards = document.querySelectorAll('.contact-card');
        this.init();
    }

    init() {
        this.contactCards.forEach(card => {
            this.addCardInteractions(card);
        });
    }

    addCardInteractions(card) {
        const link = card.querySelector('.contact-link');
        
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleContactAction(card, link);
            });
        }

        // Add hover effects
        card.addEventListener('mouseenter', () => {
            this.animateCard(card);
        });
    }

    handleContactAction(card, link) {
        const action = link.textContent.toLowerCase();
        const cardTitle = card.querySelector('h3').textContent;
        
        if (action.includes('directions')) {
            this.showDirectionsModal();
        } else if (action.includes('call')) {
            this.initiateCall(link.href);
        } else if (action.includes('email')) {
            this.openEmailClient(link.href);
        }
    }

    showDirectionsModal() {
        const modal = document.createElement('div');
        modal.className = 'directions-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Get Directions</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="directions-content">
                            <div class="address-info">
                                <h3>Savory Bites</h3>
                                <p>123 Culinary Street<br>Food City, FC 12345</p>
                            </div>
                            <div class="directions-actions">
                                <a href="https://maps.google.com" target="_blank" class="btn btn-primary">Google Maps</a>
                                <a href="https://maps.apple.com" target="_blank" class="btn btn-secondary">Apple Maps</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal);
    }

    initiateCall(phoneNumber) {
        // For mobile devices, this will open the phone app
        window.location.href = phoneNumber;
    }

    openEmailClient(emailAddress) {
        // Open default email client
        window.location.href = emailAddress;
    }

    showModal(modal) {
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease-out;
        `;

        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);

        // Close functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        closeBtn.addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeModal(modal);
            }
        });
    }

    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    animateCard(card) {
        const icon = card.querySelector('.contact-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(10deg)';
            setTimeout(() => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 300);
        }
    }
}

// Map Interaction Controller
class MapController {
    constructor() {
        this.mapContainer = document.querySelector('.map-container');
        this.init();
    }

    init() {
        if (this.mapContainer) {
            this.addMapInteractions();
        }
    }

    addMapInteractions() {
        // Add click to expand map
        this.mapContainer.addEventListener('click', () => {
            this.showFullScreenMap();
        });

        // Add hover effect
        this.mapContainer.addEventListener('mouseenter', () => {
            this.mapContainer.style.transform = 'scale(1.02)';
        });

        this.mapContainer.addEventListener('mouseleave', () => {
            this.mapContainer.style.transform = 'scale(1)';
        });
    }

    showFullScreenMap() {
        const modal = document.createElement('div');
        modal.className = 'map-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content map-modal-content">
                    <div class="modal-header">
                        <h2>Interactive Map</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="map-placeholder-full">
                            <div class="map-content">
                                <i class="fas fa-map-marker-alt"></i>
                                <h3>123 Culinary Street</h3>
                                <p>Food City, FC 12345</p>
                                <div class="map-actions">
                                    <a href="https://maps.google.com" target="_blank" class="btn btn-primary">Open in Google Maps</a>
                                    <a href="tel:+15551234567" class="btn btn-secondary">Call Us</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(modal);
    }

    showModal(modal) {
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease-out;
        `;

        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);

        // Close functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        closeBtn.addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeModal(modal);
            }
        });
    }

    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }
}

// Initialize all contact page functionality
document.addEventListener('DOMContentLoaded', () => {
    new ReservationForm();
    new FAQController();
    new ContactCardController();
    new MapController();
});

// Add CSS for form validation and interactions
const contactStyles = document.createElement('style');
contactStyles.textContent = `
    .field-error {
        animation: slideDown 0.3s ease-out;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #e74c3c;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
    }
    
    .form-group input.valid,
    .form-group select.valid,
    .form-group textarea.valid {
        border-color: #27ae60;
        box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }
    
    .modal-content {
        background: var(--white);
        border-radius: var(--border-radius);
        max-width: 500px;
        width: 100%;
        box-shadow: var(--shadow-heavy);
        transform: scale(0.8);
        transition: transform 0.3s ease-out;
    }
    
    .modal-overlay:hover .modal-content {
        transform: scale(1);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem 2rem;
        border-bottom: 1px solid rgba(212, 175, 55, 0.1);
    }
    
    .modal-header h2 {
        margin: 0;
        color: var(--text-dark);
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-light);
        transition: var(--transition);
    }
    
    .modal-close:hover {
        color: var(--text-dark);
    }
    
    .modal-body {
        padding: 2rem;
    }
    
    .directions-content {
        text-align: center;
    }
    
    .address-info h3 {
        color: var(--text-dark);
        margin-bottom: 0.5rem;
    }
    
    .address-info p {
        color: var(--text-light);
        margin-bottom: 2rem;
    }
    
    .directions-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
    }
    
    .map-placeholder-full {
        height: 300px;
        background: linear-gradient(135deg, 
            rgba(212, 175, 55, 0.1) 0%, 
            rgba(44, 44, 44, 0.8) 100%),
            url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop') center/cover;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        border-radius: var(--border-radius);
    }
    
    .map-placeholder-full::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.4);
        border-radius: var(--border-radius);
    }
    
    .map-placeholder-full .map-content {
        position: relative;
        z-index: 1;
        color: white;
        text-align: center;
    }
    
    @media (max-width: 768px) {
        .modal-content {
            margin: 1rem;
        }
        
        .directions-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(contactStyles);
