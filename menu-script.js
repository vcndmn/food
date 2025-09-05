// Menu Filter Functionality
class MenuFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.menuSections = document.querySelectorAll('.menu-section');
        this.menuItems = document.querySelectorAll('.menu-item');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterClick(e.target);
            });
        });

        // Initialize with all items visible
        this.showAllItems();
    }

    handleFilterClick(button) {
        // Remove active class from all buttons
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get the category to filter by
        const category = button.getAttribute('data-category');
        
        // Filter items based on category
        if (category === 'all') {
            this.showAllItems();
        } else {
            this.filterByCategory(category);
        }
    }

    showAllItems() {
        this.menuSections.forEach(section => {
            section.classList.remove('hidden');
            section.style.display = 'block';
        });
        
        this.menuItems.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
    }

    filterByCategory(category) {
        this.menuSections.forEach(section => {
            const sectionCategory = section.getAttribute('data-category');
            
            if (sectionCategory === category) {
                section.classList.remove('hidden');
                section.style.display = 'block';
                
                // Animate items in the visible section
                const items = section.querySelectorAll('.menu-item');
                items.forEach((item, index) => {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            } else {
                section.classList.add('hidden');
                section.style.display = 'none';
            }
        });
    }
}

// Menu Item Interactions
class MenuItemInteractions {
    constructor() {
        this.menuItems = document.querySelectorAll('.menu-item');
        this.init();
    }

    init() {
        this.menuItems.forEach(item => {
            this.addHoverEffects(item);
            this.addClickEffects(item);
        });
    }

    addHoverEffects(item) {
        const image = item.querySelector('.menu-item-image img');
        const content = item.querySelector('.menu-item-content');
        
        item.addEventListener('mouseenter', () => {
            if (image) {
                image.style.transform = 'scale(1.1)';
            }
            if (content) {
                content.style.transform = 'translateY(-5px)';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            if (image) {
                image.style.transform = 'scale(1)';
            }
            if (content) {
                content.style.transform = 'translateY(0)';
            }
        });
    }

    addClickEffects(item) {
        item.addEventListener('click', () => {
            // Add click animation
            item.style.transform = 'scale(0.98)';
            setTimeout(() => {
                item.style.transform = '';
            }, 150);
            
            // Show item details (could be expanded to show modal)
            this.showItemDetails(item);
        });
    }

    showItemDetails(item) {
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        const price = item.querySelector('.price').textContent;
        
        // Create a simple notification (could be replaced with modal)
        this.showNotification(`${title} - ${price}`, description);
    }

    showNotification(title, message) {
        // Remove existing notification
        const existingNotification = document.querySelector('.menu-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'menu-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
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
            max-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
        `;
        
        // Add to page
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

// Smooth Scroll for Menu Sections
class MenuScroll {
    constructor() {
        this.init();
    }

    init() {
        // Add smooth scrolling to menu sections
        const menuLinks = document.querySelectorAll('a[href^="#menu-"]');
        menuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 100; // Account for sticky filter
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Menu Search Functionality
class MenuSearch {
    constructor() {
        this.searchInput = null;
        this.createSearchInput();
        this.init();
    }

    createSearchInput() {
        const filterContainer = document.querySelector('.filter-buttons');
        if (!filterContainer) return;
        
        const searchContainer = document.createElement('div');
        searchContainer.className = 'menu-search-container';
        searchContainer.innerHTML = `
            <div class="search-input-wrapper">
                <i class="fas fa-search"></i>
                <input type="text" placeholder="Search menu items..." class="menu-search-input">
                <button class="search-clear" style="display: none;">&times;</button>
            </div>
        `;
        
        // Insert before filter buttons
        filterContainer.parentNode.insertBefore(searchContainer, filterContainer);
        
        this.searchInput = searchContainer.querySelector('.menu-search-input');
        this.clearButton = searchContainer.querySelector('.search-clear');
    }

    init() {
        if (!this.searchInput) return;
        
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
        
        this.clearButton.addEventListener('click', () => {
            this.clearSearch();
        });
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        if (searchTerm === '') {
            this.showAllItems();
            this.clearButton.style.display = 'none';
            return;
        }
        
        this.clearButton.style.display = 'block';
        
        this.menuItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                
                // Highlight matching text
                this.highlightText(item, searchTerm);
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
            }
        });
    }

    highlightText(item, searchTerm) {
        const title = item.querySelector('h3');
        const description = item.querySelector('p');
        
        // Remove existing highlights
        this.removeHighlights(item);
        
        // Add highlights
        if (title.textContent.toLowerCase().includes(searchTerm)) {
            this.addHighlight(title, searchTerm);
        }
        
        if (description.textContent.toLowerCase().includes(searchTerm)) {
            this.addHighlight(description, searchTerm);
        }
    }

    addHighlight(element, searchTerm) {
        const text = element.textContent;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        const highlightedText = text.replace(regex, '<mark>$1</mark>');
        element.innerHTML = highlightedText;
    }

    removeHighlights(item) {
        const marks = item.querySelectorAll('mark');
        marks.forEach(mark => {
            mark.outerHTML = mark.textContent;
        });
    }

    showAllItems() {
        this.menuItems.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
        
        // Remove all highlights
        this.menuItems.forEach(item => {
            this.removeHighlights(item);
        });
    }

    clearSearch() {
        this.searchInput.value = '';
        this.clearButton.style.display = 'none';
        this.showAllItems();
    }
}

// Menu Animation Controller
class MenuAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.addStaggeredAnimations();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe menu sections
        this.menuItems.forEach(item => {
            observer.observe(item);
        });
    }

    addStaggeredAnimations() {
        this.menuItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    }
}

// Price Calculator (for future enhancement)
class PriceCalculator {
    constructor() {
        this.selectedItems = [];
        this.init();
    }

    init() {
        // Add to cart functionality could be implemented here
        this.menuItems.forEach(item => {
            const addToCartBtn = item.querySelector('.add-to-cart');
            if (addToCartBtn) {
                addToCartBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.addToCart(item);
                });
            }
        });
    }

    addToCart(item) {
        const title = item.querySelector('h3').textContent;
        const price = item.querySelector('.price').textContent;
        
        this.selectedItems.push({
            title,
            price: parseFloat(price.replace('$', ''))
        });
        
        this.updateCartDisplay();
    }

    updateCartDisplay() {
        // Cart display functionality could be implemented here
        console.log('Cart items:', this.selectedItems);
    }
}

// Initialize all menu functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MenuFilter();
    new MenuItemInteractions();
    new MenuScroll();
    new MenuSearch();
    new MenuAnimations();
    new PriceCalculator();
});

// Add CSS for search functionality
const searchStyles = document.createElement('style');
searchStyles.textContent = `
    .menu-search-container {
        margin-bottom: 2rem;
        display: flex;
        justify-content: center;
    }
    
    .search-input-wrapper {
        position: relative;
        max-width: 400px;
        width: 100%;
    }
    
    .search-input-wrapper i {
        position: absolute;
        left: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-light);
    }
    
    .menu-search-input {
        width: 100%;
        padding: 12px 45px 12px 45px;
        border: 2px solid var(--primary-color);
        border-radius: 25px;
        font-size: 1rem;
        background: var(--white);
        transition: var(--transition);
    }
    
    .menu-search-input:focus {
        outline: none;
        box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.2);
    }
    
    .search-clear {
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        font-size: 1.2rem;
        color: var(--text-light);
        cursor: pointer;
        transition: var(--transition);
    }
    
    .search-clear:hover {
        color: var(--text-dark);
    }
    
    mark {
        background: var(--primary-color);
        color: var(--text-dark);
        padding: 2px 4px;
        border-radius: 3px;
    }
    
    .menu-notification {
        animation: slideInRight 0.3s ease-out;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(0);
        }
    }
    
    .notification-content h4 {
        margin: 0 0 0.5rem 0;
        color: var(--text-dark);
    }
    
    .notification-content p {
        margin: 0;
        color: var(--text-light);
        font-size: 0.9rem;
    }
    
    .notification-close {
        position: absolute;
        top: 5px;
        right: 10px;
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: var(--text-light);
        transition: var(--transition);
    }
    
    .notification-close:hover {
        color: var(--text-dark);
    }
`;
document.head.appendChild(searchStyles);
