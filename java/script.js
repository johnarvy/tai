// ==================== DARK MODE / LIGHT MODE TOGGLE SCRIPT ====================
// ==================== MOBILE MENU TOGGLE SCRIPT ====================

// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Get DOM Elements ==========
    const toggleButton = document.getElementById('darkModeToggle');
    const htmlElement = document.documentElement;
    const iconSpan = toggleButton.querySelector('span');
    
    // ========== Check for Saved User Preference ==========
    // Check if user has a saved theme preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        // If dark mode was previously selected, apply it on page load
        htmlElement.classList.add('dark');
        iconSpan.textContent = 'light_mode'; // Show sun icon when in dark mode
    } else {
        // Default to light mode
        htmlElement.classList.remove('dark');
        iconSpan.textContent = 'dark_mode'; // Show moon icon when in light mode
    }
    
    // ========== Toggle Button Click Event ==========
    toggleButton.addEventListener('click', function() {
        // Add rotation animation class
        toggleButton.classList.add('toggling');
        
        // Check if dark mode is currently active
        if (htmlElement.classList.contains('dark')) {
            // Switch to Light Mode
            htmlElement.classList.remove('dark');
            iconSpan.textContent = 'dark_mode'; // Show moon icon
            localStorage.setItem('theme', 'light'); // Save preference
        } else {
            // Switch to Dark Mode
            htmlElement.classList.add('dark');
            iconSpan.textContent = 'light_mode'; // Show sun icon
            localStorage.setItem('theme', 'dark'); // Save preference
        }
        
        // Remove the animation class after transition completes
        setTimeout(() => {
            toggleButton.classList.remove('toggling');
        }, 500);
    });
    
    // ========== Mobile Menu Toggle Functionality ==========
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    const closeMobileMenuBtn = document.getElementById('closeMobileMenu');
    const menuToggleIcon = document.getElementById('menuToggleIcon');
    const menuTopPath = document.getElementById('menuTopPath');
    
    // Track menu state
    let isMenuOpen = false;
    
    // Function to open mobile menu
    function openMobileMenu() {
        isMenuOpen = true;
        mobileMenuBackdrop.classList.remove('hidden');
        // Use setTimeout to ensure transition works
        setTimeout(() => {
            mobileMenu.classList.remove('translate-x-full');
            mobileMenu.classList.add('translate-x-0');
        }, 10);
        // Animate hamburger icon to X
        menuToggleIcon.classList.add('menu-open');
        menuTopPath.classList.add('menu-open');
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
    }
    
    // Function to close mobile menu
    function closeMobileMenu() {
        isMenuOpen = false;
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
        // Hide backdrop after transition
        setTimeout(() => {
            mobileMenuBackdrop.classList.add('hidden');
        }, 300);
        // Animate X back to hamburger icon
        menuToggleIcon.classList.remove('menu-open');
        menuTopPath.classList.remove('menu-open');
        // Restore body scroll
        document.body.style.overflow = '';
    }
    
    // Toggle mobile menu when hamburger icon is clicked
    mobileMenuToggle.addEventListener('click', function() {
        if (isMenuOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
    
    // Close menu when clicking the close button
    closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
    
    // Close menu when clicking on backdrop
    mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
});

// ==================== SCROLL ANIMATION FOR FOOTER ====================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('in-view');
            }, delay);
            // Unobserve after animation to improve performance
            animateOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with scroll-animate class
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(el => {
        animateOnScroll.observe(el);
    });
});

// ==================== PAGE LOAD ANIMATIONS ====================

window.addEventListener('load', () => {
    // Fade in the entire page on load
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 10);
    
    // Animate hero section elements
    const heroElements = document.querySelectorAll('.hero-animate');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 150));
    });
    
    // Animate module cards on landing page
    const moduleCards = document.querySelectorAll('.module-card-animate');
    moduleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
    
    // Animate feature cards
    const featureCards = document.querySelectorAll('.feature-card-animate');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 150 + (index * 100));
    });
});

// ==================== SMOOTH SCROLL ====================

document.addEventListener('DOMContentLoaded', () => {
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
});

// ==================== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ====================

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (!section.closest('.hero') && section.id !== 'modules-section') {
            fadeInObserver.observe(section);
        }
    });
});

// ==================== END OF SCRIPTS ====================

// ==================== SEARCH FUNCTIONALITY ====================
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    let currentHighlightIndex = 0;
    let highlightedElements = [];
    
    if (searchInput && searchResults) {
        // Sample search data
        const searchData = [
            { title: 'Algebra Basics', type: 'Module', url: 'modules.html', description: 'Understanding variables and equations' },
            { title: 'Geometry Fundamentals', type: 'Module', url: 'modules.html', description: 'Shapes and spatial properties' },
            { title: 'Trigonometry Essentials', type: 'Module', url: 'modules.html', description: 'Angles and triangles' },
            { title: 'Calculus Introduction', type: 'Module', url: 'modules.html', description: 'Limits and derivatives' },
            { title: 'Algebra Quiz', type: 'Quiz', url: 'quizzes.html', description: 'Test your algebra knowledge' },
            { title: 'Geometry Quiz', type: 'Quiz', url: 'quizzes.html', description: 'Test your geometry skills' },
            { title: 'Trigonometry Quiz', type: 'Quiz', url: 'quizzes.html', description: 'Challenge your trig skills' },
            { title: 'Introduction to Functions', type: 'Video', url: 'videos.html', description: 'Learn about functions' },
            { title: 'Quadratic Equations', type: 'Video', url: 'videos.html', description: 'Solving quadratic equations' },
            { title: 'Pythagorean Theorem', type: 'Video', url: 'videos.html', description: 'Understanding the theorem' }
        ];
        
        // Function to remove all highlights
        function clearHighlights() {
            const highlighted = document.querySelectorAll('.search-highlight');
            highlighted.forEach(el => {
                const parent = el.parentNode;
                parent.replaceChild(document.createTextNode(el.textContent), el);
                parent.normalize();
            });
            highlightedElements = [];
            currentHighlightIndex = 0;
        }
        
        // Function to highlight text in page
        function highlightTextInPage(searchTerm) {
            clearHighlights();
            
            if (!searchTerm || searchTerm.length < 2) return;
            
            const mainContent = document.querySelector('main');
            if (!mainContent) return;
            
            const walker = document.createTreeWalker(
                mainContent,
                NodeFilter.SHOW_TEXT,
                {
                    acceptNode: function(node) {
                        if (node.parentElement.tagName === 'SCRIPT' || 
                            node.parentElement.tagName === 'STYLE' ||
                            node.parentElement.tagName === 'INPUT' ||
                            node.parentElement.tagName === 'TEXTAREA') {
                            return NodeFilter.FILTER_REJECT;
                        }
                        if (node.nodeValue.trim().length > 0) {
                            return NodeFilter.FILTER_ACCEPT;
                        }
                        return NodeFilter.FILTER_REJECT;
                    }
                }
            );
            
            const textNodes = [];
            let node;
            while (node = walker.nextNode()) {
                textNodes.push(node);
            }
            
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            textNodes.forEach(textNode => {
                const text = textNode.nodeValue;
                if (regex.test(text)) {
                    const fragment = document.createDocumentFragment();
                    let lastIndex = 0;
                    const matches = text.matchAll(new RegExp(`(${searchTerm})`, 'gi'));
                    
                    for (const match of matches) {
                        if (match.index > lastIndex) {
                            fragment.appendChild(document.createTextNode(text.substring(lastIndex, match.index)));
                        }
                        
                        const highlightSpan = document.createElement('span');
                        highlightSpan.className = 'search-highlight';
                        highlightSpan.textContent = match[0];
                        highlightSpan.style.backgroundColor = '#38e07b';
                        highlightSpan.style.color = '#122118';
                        highlightSpan.style.padding = '2px 4px';
                        highlightSpan.style.borderRadius = '3px';
                        highlightSpan.style.fontWeight = 'bold';
                        fragment.appendChild(highlightSpan);
                        highlightedElements.push(highlightSpan);
                        
                        lastIndex = match.index + match[0].length;
                    }
                    
                    if (lastIndex < text.length) {
                        fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
                    }
                    
                    textNode.parentNode.replaceChild(fragment, textNode);
                }
            });
            
            if (highlightedElements.length > 0) {
                showSearchCount(highlightedElements.length);
                scrollToHighlight(0);
            } else {
                showSearchCount(0);
            }
        }
        
        function showSearchCount(count) {
            let countDisplay = document.getElementById('searchCountDisplay');
            if (!countDisplay) {
                countDisplay = document.createElement('div');
                countDisplay.id = 'searchCountDisplay';
                countDisplay.style.cssText = 'position: fixed; top: 90px; right: 20px; background: #38e07b; color: #122118; padding: 8px 16px; border-radius: 20px; font-weight: bold; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.2);';
                document.body.appendChild(countDisplay);
            }
            
            if (count > 0) {
                countDisplay.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span>${count} match${count !== 1 ? 'es' : ''} found</span>
                        <div style="display: flex; gap: 4px;">
                            <button id="prevMatch" style="background: rgba(0,0,0,0.2); border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;" title="Previous">↑</button>
                            <button id="nextMatch" style="background: rgba(0,0,0,0.2); border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;" title="Next">↓</button>
                            <button id="clearSearch" style="background: rgba(0,0,0,0.2); border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;" title="Clear">✕</button>
                        </div>
                    </div>
                `;
                countDisplay.style.display = 'block';
                
                document.getElementById('prevMatch').addEventListener('click', () => navigateHighlight(-1));
                document.getElementById('nextMatch').addEventListener('click', () => navigateHighlight(1));
                document.getElementById('clearSearch').addEventListener('click', () => {
                    clearHighlights();
                    countDisplay.style.display = 'none';
                    searchInput.value = '';
                });
            } else {
                countDisplay.textContent = 'No matches found';
                countDisplay.style.display = 'block';
                setTimeout(() => {
                    countDisplay.style.display = 'none';
                }, 3000);
            }
        }
        
        function scrollToHighlight(index) {
            if (highlightedElements.length === 0) return;
            
            highlightedElements.forEach(el => {
                el.style.backgroundColor = '#38e07b';
                el.style.outline = 'none';
            });
            
            const element = highlightedElements[index];
            element.style.backgroundColor = '#2ec56b';
            element.style.outline = '3px solid #38e07b';
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            currentHighlightIndex = index;
            updateCountDisplay();
        }
        
        function navigateHighlight(direction) {
            if (highlightedElements.length === 0) return;
            
            currentHighlightIndex += direction;
            if (currentHighlightIndex < 0) {
                currentHighlightIndex = highlightedElements.length - 1;
            } else if (currentHighlightIndex >= highlightedElements.length) {
                currentHighlightIndex = 0;
            }
            
            scrollToHighlight(currentHighlightIndex);
        }
        
        function updateCountDisplay() {
            const countDisplay = document.getElementById('searchCountDisplay');
            if (countDisplay && highlightedElements.length > 0) {
                const firstSpan = countDisplay.querySelector('span');
                if (firstSpan) {
                    firstSpan.textContent = `${currentHighlightIndex + 1} of ${highlightedElements.length}`;
                }
            }
        }
        
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            
            if (query.length === 0) {
                searchResults.classList.add('hidden');
                searchResults.innerHTML = '';
                return;
            }
            
            const results = searchData.filter(item => 
                item.title.toLowerCase().includes(query) || 
                item.description.toLowerCase().includes(query) ||
                item.type.toLowerCase().includes(query)
            );
            
            if (results.length > 0) {
                searchResults.innerHTML = results.map(item => `
                    <a href="${item.url}" class="search-result-item block">
                        <div class="flex items-start gap-3">
                            <span class="material-symbols-outlined text-primary mt-1">
                                ${item.type === 'Module' ? 'school' : item.type === 'Quiz' ? 'quiz' : 'smart_display'}
                            </span>
                            <div class="flex-1">
                                <div class="font-bold text-text-main-light dark:text-white">${item.title}</div>
                                <div class="text-xs text-text-sub-light dark:text-text-sub-dark">${item.type} • ${item.description}</div>
                            </div>
                        </div>
                    </a>
                `).join('');
                searchResults.classList.remove('hidden');
            } else {
                searchResults.innerHTML = '<div class="p-4 text-center text-text-sub-light dark:text-text-sub-dark">No results found. Press Enter to search in page.</div>';
                searchResults.classList.remove('hidden');
            }
        });
        
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.add('hidden');
            }
        });
        
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = this.value.trim();
                if (query.length >= 2) {
                    highlightTextInPage(query);
                    searchResults.classList.add('hidden');
                }
            } else if (e.key === 'Escape') {
                searchResults.classList.add('hidden');
                clearHighlights();
                const countDisplay = document.getElementById('searchCountDisplay');
                if (countDisplay) countDisplay.style.display = 'none';
                this.blur();
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (highlightedElements.length > 0) {
                if (e.key === 'ArrowDown' || e.key === 'F3') {
                    e.preventDefault();
                    navigateHighlight(1);
                } else if (e.key === 'ArrowUp' || (e.shiftKey && e.key === 'F3')) {
                    e.preventDefault();
                    navigateHighlight(-1);
                }
            }
        });
    }
});

// ==================== NOTES SYSTEM ====================
document.addEventListener('DOMContentLoaded', function() {
    const floatingNotesBtn = document.getElementById('floatingNotesBtn');
    const notesModal = document.getElementById('notesModal');
    const closeNotes = document.getElementById('closeNotes');
    const noteTitle = document.getElementById('noteTitle');
    const noteContent = document.getElementById('noteContent');
    const saveNoteBtn = document.getElementById('saveNote');
    const clearNoteBtn = document.getElementById('clearNote');
    const notesList = document.getElementById('notesList');
    
    let currentEditIndex = null;
    
    function getNotes() {
        return JSON.parse(localStorage.getItem('mathlearn_notes') || '[]');
    }
    
    function saveNotes(notes) {
        localStorage.setItem('mathlearn_notes', JSON.stringify(notes));
    }
    
    function renderNotes() {
        const notes = getNotes();
        if (notesList) {
            if (notes.length === 0) {
                notesList.innerHTML = '<p class="text-center text-text-sub-light dark:text-text-sub-dark py-4">No notes yet. Start taking notes!</p>';
            } else {
                notesList.innerHTML = notes.map((note, index) => `
                    <div class="p-4 rounded-xl bg-[#e0e7e3] dark:bg-[#264532]">
                        <div class="flex items-start justify-between mb-2">
                            <h4 class="font-bold text-text-main-light dark:text-white flex-1">${note.title || 'Untitled Note'}</h4>
                            <div class="flex gap-2">
                                <button onclick="editNote(${index})" class="size-8 rounded-full hover:bg-primary/20 flex items-center justify-center transition-colors">
                                    <span class="material-symbols-outlined text-sm">edit</span>
                                </button>
                                <button onclick="deleteNote(${index})" class="size-8 rounded-full hover:bg-red-500/20 flex items-center justify-center transition-colors">
                                    <span class="material-symbols-outlined text-sm text-red-500">delete</span>
                                </button>
                            </div>
                        </div>
                        <p class="text-sm text-text-sub-light dark:text-text-sub-dark whitespace-pre-wrap">${note.content}</p>
                        <p class="text-xs text-text-sub-light dark:text-text-sub-dark mt-2">${new Date(note.timestamp).toLocaleString()}</p>
                    </div>
                `).join('');
            }
        }
    }
    
    window.editNote = function(index) {
        const notes = getNotes();
        const note = notes[index];
        if (noteTitle) noteTitle.value = note.title;
        if (noteContent) noteContent.value = note.content;
        currentEditIndex = index;
        if (notesModal) {
            notesModal.scrollTop = 0;
        }
    };
    
    window.deleteNote = function(index) {
        if (confirm('Are you sure you want to delete this note?')) {
            let notes = getNotes();
            notes.splice(index, 1);
            saveNotes(notes);
            renderNotes();
        }
    };
    
    if (floatingNotesBtn && notesModal) {
        floatingNotesBtn.addEventListener('click', function() {
            renderNotes();
            notesModal.classList.remove('hidden');
        });
        
        closeNotes.addEventListener('click', function() {
            notesModal.classList.add('hidden');
            if (noteTitle) noteTitle.value = '';
            if (noteContent) noteContent.value = '';
            currentEditIndex = null;
        });
        
        notesModal.addEventListener('click', function(e) {
            if (e.target === notesModal) {
                notesModal.classList.add('hidden');
                if (noteTitle) noteTitle.value = '';
                if (noteContent) noteContent.value = '';
                currentEditIndex = null;
            }
        });
        
        saveNoteBtn.addEventListener('click', function() {
            const title = noteTitle.value.trim();
            const content = noteContent.value.trim();
            
            if (!content) {
                alert('Please write some content for your note.');
                return;
            }
            
            let notes = getNotes();
            
            if (currentEditIndex !== null) {
                notes[currentEditIndex] = {
                    title: title || 'Untitled Note',
                    content: content,
                    timestamp: Date.now()
                };
                currentEditIndex = null;
            } else {
                notes.unshift({
                    title: title || 'Untitled Note',
                    content: content,
                    timestamp: Date.now()
                });
            }
            
            saveNotes(notes);
            renderNotes();
            
            noteTitle.value = '';
            noteContent.value = '';
            
            const successMsg = document.createElement('div');
            successMsg.className = 'fixed top-24 right-6 bg-primary text-[#122118] px-6 py-3 rounded-xl shadow-xl z-50 font-bold';
            successMsg.textContent = 'Note saved successfully!';
            document.body.appendChild(successMsg);
            setTimeout(() => {
                successMsg.style.transition = 'opacity 0.3s';
                successMsg.style.opacity = '0';
                setTimeout(() => successMsg.remove(), 300);
            }, 2000);
        });
        
        clearNoteBtn.addEventListener('click', function() {
            noteTitle.value = '';
            noteContent.value = '';
            currentEditIndex = null;
        });
        
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 's' && !notesModal.classList.contains('hidden')) {
                e.preventDefault();
                saveNoteBtn.click();
            }
        });
    }
});
