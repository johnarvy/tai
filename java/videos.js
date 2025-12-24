/* ==================== VIDEO TUTORIALS PAGE JAVASCRIPT ==================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Filter Functionality ==========
    const filterButtons = document.querySelectorAll('.video-filter-btn');
    const videoCards = document.querySelectorAll('.video-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the category to filter
            const category = this.dataset.category;
            
            // Filter video cards
            videoCards.forEach(card => {
                if (category === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const cardCategory = card.dataset.category;
                    if (cardCategory === category) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
            
            // Re-stagger animations for visible cards
            const visibleCards = document.querySelectorAll('.video-card:not(.hidden)');
            visibleCards.forEach((card, index) => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s both`;
                }, 10);
            });
        });
    });
    
    // ========== Video Card Click Handler ==========
    videoCards.forEach(card => {
        card.addEventListener('click', function() {
            const videoId = this.dataset.video;
            const videoTitle = this.querySelector('h3').textContent;
            
            // Open YouTube video in new tab
            window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
            
            console.log(`Opening video: ${videoTitle} (ID: ${videoId})`);
        });
    });
    
    // ========== Hover Effect Enhancement ==========
    videoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ========== Playlist Card Tracking (Optional) ==========
    const playlistCards = document.querySelectorAll('.playlist-card');
    
    playlistCards.forEach(card => {
        card.addEventListener('click', function(e) {
            const playlistTitle = this.querySelector('h3').textContent;
            console.log(`Playlist Opened: ${playlistTitle}`);
        });
    });
    
    // ========== Scroll Animation for Playlists ==========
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
    
    // Observe playlist cards
    playlistCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
});
