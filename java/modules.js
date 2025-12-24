// ==================== DARK MODE TOGGLE ====================
const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.classList.toggle('dark', currentTheme === 'dark');

// Toggle dark mode
darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const theme = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});

// ==================== MOBILE MENU TOGGLE ====================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
const closeMobileMenu = document.getElementById('closeMobileMenu');

// Open mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
    mobileMenuBackdrop.classList.remove('hidden');
});

// Close mobile menu
const closeMobileMenuFunction = () => {
    mobileMenu.classList.add('translate-x-full');
    mobileMenuBackdrop.classList.add('hidden');
};

closeMobileMenu.addEventListener('click', closeMobileMenuFunction);
mobileMenuBackdrop.addEventListener('click', closeMobileMenuFunction);

// ==================== MODULE FILTERING ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const moduleCards = document.querySelectorAll('.module-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove('active', 'bg-primary', 'text-[#122118]');
            btn.classList.add('border-2', 'border-[#e0e7e3]', 'dark:border-[#264532]', 'text-text-main-light', 'dark:text-white');
        });
        
        // Add active class to clicked button
        button.classList.add('active', 'bg-primary', 'text-[#122118]');
        button.classList.remove('border-2', 'border-[#e0e7e3]', 'dark:border-[#264532]', 'text-text-main-light', 'dark:text-white');
        
        // Get the filter value
        const filterValue = button.getAttribute('data-filter');
        
        // Filter modules with animation
        moduleCards.forEach((card, index) => {
            const cardLevel = card.getAttribute('data-level');
            
            if (filterValue === 'all' || cardLevel === filterValue) {
                // Show card with staggered animation
                card.style.display = 'flex';
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `fadeInUp 0.6s ease forwards`;
                    card.style.animationDelay = `${index * 0.1}s`;
                }, 10);
            } else {
                // Hide card
                card.style.display = 'none';
            }
        });
    });
});

// ==================== SMOOTH SCROLL ====================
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

// ==================== MODULE CARD INTERACTIONS ====================
// Add subtle interaction feedback
moduleCards.forEach(card => {
    const button = card.querySelector('button');
    
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        const rect = button.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left - 10) + 'px';
        ripple.style.top = (e.clientY - rect.top - 10) + 'px';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Simulate module opening (you can replace this with actual navigation)
        console.log('Opening module:', card.querySelector('h3').textContent);
        
        // Optional: Show a toast notification
        showToast('Module opening...');
    });
});

// ==================== TOAST NOTIFICATION ====================
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification fixed bottom-8 right-8 bg-[#122118] dark:bg-white text-white dark:text-[#122118] px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2';
    toast.innerHTML = `
        <span class="material-symbols-outlined text-primary">check_circle</span>
        <span class="font-medium">${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => {
        toast.style.transition = 'all 0.3s ease';
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 10);
});
