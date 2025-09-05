// About Page Specific JavaScript

// Timeline Animation Controller
class TimelineController {
    constructor() {
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.addTimelineInteractions();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        this.timelineItems.forEach(item => {
            observer.observe(item);
        });
    }

    addTimelineInteractions() {
        this.timelineItems.forEach((item, index) => {
            // Add click interaction to reveal more details
            item.addEventListener('click', () => {
                this.showTimelineDetails(item, index);
            });

            // Add hover effects
            item.addEventListener('mouseenter', () => {
                this.highlightTimelineItem(item);
            });

            item.addEventListener('mouseleave', () => {
                this.unhighlightTimelineItem(item);
            });
        });
    }

    showTimelineDetails(item, index) {
        const year = item.querySelector('.timeline-year').textContent;
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        
        // Create modal or expand details
        this.createTimelineModal(year, title, description);
    }

    createTimelineModal(year, title, description) {
        // Remove existing modal
        const existingModal = document.querySelector('.timeline-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'timeline-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>${year}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <h3>${title}</h3>
                        <p>${description}</p>
                        <div class="modal-actions">
                            <button class="btn btn-primary">Learn More</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add styles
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
            this.closeTimelineModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeTimelineModal(modal);
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeTimelineModal(modal);
            }
        });
    }

    closeTimelineModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    highlightTimelineItem(item) {
        item.style.transform = 'scale(1.02)';
        item.style.boxShadow = 'var(--shadow-heavy)';
    }

    unhighlightTimelineItem(item) {
        item.style.transform = '';
        item.style.boxShadow = '';
    }
}

// Team Member Interactions
class TeamController {
    constructor() {
        this.teamMembers = document.querySelectorAll('.team-member');
        this.init();
    }

    init() {
        this.addMemberInteractions();
        this.setupMemberAnimations();
    }

    addMemberInteractions() {
        this.teamMembers.forEach(member => {
            const image = member.querySelector('.member-image');
            const socialLinks = member.querySelectorAll('.member-social a');
            
            // Add click to view profile
            member.addEventListener('click', () => {
                this.showMemberProfile(member);
            });

            // Social link interactions
            socialLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.handleSocialClick(link, member);
                });
            });

            // Add hover effects
            member.addEventListener('mouseenter', () => {
                this.animateSocialLinks(socialLinks);
            });
        });
    }

    showMemberProfile(member) {
        const name = member.querySelector('h3').textContent;
        const role = member.querySelector('.member-role').textContent;
        const bio = member.querySelector('.member-bio').textContent;
        const image = member.querySelector('img').src;
        
        this.createMemberModal(name, role, bio, image);
    }

    createMemberModal(name, role, bio, image) {
        // Remove existing modal
        const existingModal = document.querySelector('.member-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'member-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content member-modal-content">
                    <div class="modal-header">
                        <h2>Team Member</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="member-profile">
                            <div class="member-profile-image">
                                <img src="${image}" alt="${name}">
                            </div>
                            <div class="member-profile-info">
                                <h3>${name}</h3>
                                <p class="member-role">${role}</p>
                                <p class="member-bio">${bio}</p>
                                <div class="member-social">
                                    <a href="#"><i class="fab fa-instagram"></i></a>
                                    <a href="#"><i class="fab fa-twitter"></i></a>
                                    <a href="#"><i class="fab fa-linkedin"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add styles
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
            this.closeMemberModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeMemberModal(modal);
            }
        });
    }

    closeMemberModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    animateSocialLinks(links) {
        links.forEach((link, index) => {
            setTimeout(() => {
                link.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    link.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }

    handleSocialClick(link, member) {
        const platform = link.querySelector('i').className;
        const memberName = member.querySelector('h3').textContent;
        
        // Show notification
        this.showSocialNotification(platform, memberName);
    }

    showSocialNotification(platform, memberName) {
        const notification = document.createElement('div');
        notification.className = 'social-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="${platform}"></i>
                <span>Follow ${memberName} on ${this.getPlatformName(platform)}</span>
            </div>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--white);
            border: 2px solid var(--primary-color);
            border-radius: var(--border-radius);
            padding: 1rem;
            box-shadow: var(--shadow-heavy);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    getPlatformName(className) {
        if (className.includes('instagram')) return 'Instagram';
        if (className.includes('twitter')) return 'Twitter';
        if (className.includes('linkedin')) return 'LinkedIn';
        return 'Social Media';
    }

    setupMemberAnimations() {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        this.teamMembers.forEach(member => {
            observer.observe(member);
        });
    }
}

// Awards Animation Controller
class AwardsController {
    constructor() {
        this.awardItems = document.querySelectorAll('.award-item');
        this.init();
    }

    init() {
        this.setupAwardAnimations();
        this.addAwardInteractions();
    }

    setupAwardAnimations() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateAward(entry.target);
                }
            });
        }, observerOptions);

        this.awardItems.forEach(item => {
            observer.observe(item);
        });
    }

    animateAward(award) {
        const icon = award.querySelector('.award-icon');
        const title = award.querySelector('h3');
        const description = award.querySelector('p');

        // Staggered animation
        setTimeout(() => {
            icon.style.transform = 'scale(1.2) rotate(360deg)';
            setTimeout(() => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 600);
        }, 200);

        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 400);

        setTimeout(() => {
            description.style.opacity = '1';
            description.style.transform = 'translateY(0)';
        }, 600);
    }

    addAwardInteractions() {
        this.awardItems.forEach(award => {
            award.addEventListener('click', () => {
                this.showAwardDetails(award);
            });

            award.addEventListener('mouseenter', () => {
                this.highlightAward(award);
            });

            award.addEventListener('mouseleave', () => {
                this.unhighlightAward(award);
            });
        });
    }

    showAwardDetails(award) {
        const title = award.querySelector('h3').textContent;
        const description = award.querySelector('p').textContent;
        const icon = award.querySelector('.award-icon i').className;
        
        this.createAwardModal(title, description, icon);
    }

    createAwardModal(title, description, icon) {
        // Remove existing modal
        const existingModal = document.querySelector('.award-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'award-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content award-modal-content">
                    <div class="modal-header">
                        <h2>Award Details</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="award-details">
                            <div class="award-icon-large">
                                <i class="${icon}"></i>
                            </div>
                            <h3>${title}</h3>
                            <p>${description}</p>
                            <div class="award-actions">
                                <button class="btn btn-primary">Learn More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add styles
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
            this.closeAwardModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeAwardModal(modal);
            }
        });
    }

    closeAwardModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    highlightAward(award) {
        const icon = award.querySelector('.award-icon');
        icon.style.transform = 'scale(1.1)';
        icon.style.boxShadow = 'var(--shadow-heavy)';
    }

    unhighlightAward(award) {
        const icon = award.querySelector('.award-icon');
        icon.style.transform = '';
        icon.style.boxShadow = '';
    }
}

// Philosophy Point Interactions
class PhilosophyController {
    constructor() {
        this.philosophyPoints = document.querySelectorAll('.philosophy-point');
        this.init();
    }

    init() {
        this.addPointInteractions();
    }

    addPointInteractions() {
        this.philosophyPoints.forEach(point => {
            point.addEventListener('click', () => {
                this.expandPhilosophyPoint(point);
            });

            point.addEventListener('mouseenter', () => {
                this.animatePointIcon(point);
            });
        });
    }

    expandPhilosophyPoint(point) {
        const title = point.querySelector('h4').textContent;
        const description = point.querySelector('p').textContent;
        const icon = point.querySelector('.point-icon i').className;
        
        this.createPhilosophyModal(title, description, icon);
    }

    createPhilosophyModal(title, description, icon) {
        // Remove existing modal
        const existingModal = document.querySelector('.philosophy-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'philosophy-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content philosophy-modal-content">
                    <div class="modal-header">
                        <h2>Our Philosophy</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="philosophy-details">
                            <div class="philosophy-icon-large">
                                <i class="${icon}"></i>
                            </div>
                            <h3>${title}</h3>
                            <p>${description}</p>
                            <div class="philosophy-actions">
                                <button class="btn btn-primary">Learn More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add styles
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
            this.closePhilosophyModal(modal);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closePhilosophyModal(modal);
            }
        });
    }

    closePhilosophyModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    animatePointIcon(point) {
        const icon = point.querySelector('.point-icon');
        icon.style.transform = 'scale(1.1) rotate(10deg)';
        setTimeout(() => {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}

// Initialize all about page functionality
document.addEventListener('DOMContentLoaded', () => {
    new TimelineController();
    new TeamController();
    new AwardsController();
    new PhilosophyController();
});

// Add CSS for modals and interactions
const aboutStyles = document.createElement('style');
aboutStyles.textContent = `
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
        max-width: 600px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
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
    
    .member-profile {
        display: grid;
        grid-template-columns: 200px 1fr;
        gap: 2rem;
        align-items: center;
    }
    
    .member-profile-image img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: var(--border-radius);
    }
    
    .member-profile-info h3 {
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
    
    .member-profile-info .member-role {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 1rem;
    }
    
    .member-profile-info .member-bio {
        color: var(--text-light);
        line-height: 1.6;
        margin-bottom: 1.5rem;
    }
    
    .member-profile .member-social {
        display: flex;
        gap: 1rem;
    }
    
    .member-profile .member-social a {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        color: var(--text-dark);
        border-radius: 50%;
        text-decoration: none;
        transition: var(--transition);
    }
    
    .member-profile .member-social a:hover {
        background: var(--text-dark);
        color: var(--white);
        transform: scale(1.1);
    }
    
    .award-details,
    .philosophy-details {
        text-align: center;
    }
    
    .award-icon-large,
    .philosophy-icon-large {
        background: var(--gradient-primary);
        color: var(--text-dark);
        width: 100px;
        height: 100px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        margin: 0 auto 2rem;
        box-shadow: var(--shadow-medium);
    }
    
    .award-details h3,
    .philosophy-details h3 {
        color: var(--text-dark);
        margin-bottom: 1rem;
    }
    
    .award-details p,
    .philosophy-details p {
        color: var(--text-light);
        line-height: 1.6;
        margin-bottom: 2rem;
    }
    
    .social-notification {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .social-notification i {
        color: var(--primary-color);
        font-size: 1.2rem;
    }
    
    .social-notification span {
        color: var(--text-dark);
        font-weight: 500;
    }
    
    @media (max-width: 768px) {
        .modal-content {
            margin: 1rem;
            max-height: 90vh;
        }
        
        .member-profile {
            grid-template-columns: 1fr;
            text-align: center;
        }
        
        .member-profile-image {
            max-width: 200px;
            margin: 0 auto;
        }
    }
`;
document.head.appendChild(aboutStyles);
