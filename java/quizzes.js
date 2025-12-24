/* ==================== QUIZZES PAGE JAVASCRIPT ==================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Filter Functionality ==========
    const filterButtons = document.querySelectorAll('.quiz-filter-btn');
    const quizCards = document.querySelectorAll('.quiz-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the category to filter
            const category = this.dataset.category;
            
            // Filter quiz cards
            quizCards.forEach(card => {
                if (category === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const cardCategories = card.dataset.category;
                    if (cardCategories.includes(category)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
            
            // Re-stagger animations for visible cards
            const visibleCards = document.querySelectorAll('.quiz-card:not(.hidden)');
            visibleCards.forEach((card, index) => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s both`;
                }, 10);
            });
        });
    });
    
    // ========== Quiz Card Click Analytics (Optional) ==========
    const quizButtons = document.querySelectorAll('.quiz-btn');
    
    quizButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Get the quiz title
            const quizCard = this.closest('.quiz-card');
            const quizTitle = quizCard.querySelector('h3').textContent;
            
            // Log to console (you can replace this with actual analytics)
            console.log(`Quiz Started: ${quizTitle}`);
            
            // Optional: Add a loading animation or feedback
            this.innerHTML = '<span class="material-symbols-outlined animate-spin inline-block mr-2">progress_activity</span>Loading...';
        });
    });
    
    // ========== Hover Effect Enhancement ==========
    quizCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ========== Resource Link Tracking (Optional) ==========
    const resourceLinks = document.querySelectorAll('.resource-link');
    
    resourceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const resourceTitle = this.querySelector('h3').textContent;
            console.log(`Resource Visited: ${resourceTitle}`);
        });
    });
    
    // ========== Scroll Animation for Additional Resources ==========
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe resource links
    resourceLinks.forEach(link => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(20px)';
        link.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(link);
    });
    
});
