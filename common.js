// Common JavaScript functions for Genius Web App

// Theme Management
class ThemeManager {
    constructor() {
        this.init();
    }

    init() {
        // Load saved theme or default to light
        const savedTheme = localStorage.getItem('genius.theme') || 'light';
        this.setTheme(savedTheme);
        
        // Set up theme toggle listeners
        this.setupThemeToggle();
    }

    setTheme(theme) {
        const html = document.documentElement;
        if (theme === 'dark') {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
        localStorage.setItem('genius.theme', theme);
        
        // Update toggle switches
        this.updateToggleSwitches(theme === 'dark');
    }

    toggleTheme() {
        const currentTheme = localStorage.getItem('genius.theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    setupThemeToggle() {
        const toggles = document.querySelectorAll('.theme-toggle-switch');
        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => this.toggleTheme());
        });
    }

    updateToggleSwitches(isDark) {
        const toggles = document.querySelectorAll('.toggle-switch');
        toggles.forEach(toggle => {
            if (isDark) {
                toggle.classList.add('active');
            } else {
                toggle.classList.remove('active');
            }
        });
    }
}

// Navigation Management
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.highlightCurrentPage();
        this.setupMobileMenu();
    }

    highlightCurrentPage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    setupMobileMenu() {
        // Add mobile menu functionality if needed
        // This can be expanded later for mobile hamburger menu
    }
}

// User Management
class UserManager {
    constructor() {
        this.init();
    }

    init() {
        this.loadUserInfo();
    }

    saveUser(firstName, secondName) {
        const userData = {
            firstName: firstName.trim(),
            secondName: secondName.trim(),
            loginDate: new Date().toISOString()
        };
        
        localStorage.setItem('genius.user', JSON.stringify(userData));
        return userData;
    }

    getUser() {
        const userData = localStorage.getItem('genius.user');
        return userData ? JSON.parse(userData) : null;
    }

    loadUserInfo() {
        const user = this.getUser();
        if (user) {
            // Update any user display elements
            const userDisplays = document.querySelectorAll('.user-display');
            userDisplays.forEach(display => {
                display.textContent = `${user.firstName} ${user.secondName}`;
            });
        }
    }

    isLoggedIn() {
        return this.getUser() !== null;
    }

    logout() {
        localStorage.removeItem('genius.user');
        window.location.reload();
    }
}

// Storage Manager for summaries and other data
class StorageManager {
    static get(key, defaultValue = []) {
        try {
            const data = localStorage.getItem(`genius.${key}`);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Error getting data from storage:', error);
            return defaultValue;
        }
    }

    static set(key, data) {
        try {
            localStorage.setItem(`genius.${key}`, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving data to storage:', error);
            return false;
        }
    }

    static remove(key) {
        localStorage.removeItem(`genius.${key}`);
    }

    static clear() {
        const keys = Object.keys(localStorage).filter(key => key.startsWith('genius.'));
        keys.forEach(key => localStorage.removeItem(key));
    }
}

// Modal Manager
class ModalManager {
    static show(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    static hide(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    static hideAll() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }

    static setupCloseButtons() {
        const closeButtons = document.querySelectorAll('.close-btn, .modal-close');
        closeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.hide(modal.id);
                }
            });
        });

        // Close modal when clicking outside
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hide(modal.id);
                }
            });
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideAll();
            }
        });
    }
}

// Utility Functions
class Utils {
    static formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    static showMessage(message, type = 'success', duration = 3000) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.temp-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type} temp-message fade-in`;
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '9999';
        messageDiv.style.maxWidth = '300px';

        document.body.appendChild(messageDiv);

        // Auto remove after duration
        setTimeout(() => {
            messageDiv.remove();
        }, duration);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static exportToJson(data, filename) {
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    window.themeManager = new ThemeManager();
    window.navigationManager = new NavigationManager();
    window.userManager = new UserManager();
    
    // Setup modals
    ModalManager.setupCloseButtons();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Export classes for use in other files
window.ThemeManager = ThemeManager;
window.NavigationManager = NavigationManager;
window.UserManager = UserManager;
window.StorageManager = StorageManager;
window.ModalManager = ModalManager;
window.Utils = Utils;