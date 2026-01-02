// Handle Home Icon Visibility
const homeIcon = document.getElementById('homeIcon');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        homeIcon.classList.add('visible');
    } else {
        homeIcon.classList.remove('visible');
    }
});

// Smooth scroll to top when home icon is clicked
homeIcon.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Handle Recommendation Form Submission
const recommendationForm = document.getElementById('recommendationForm');
const popup = document.getElementById('popup');
const popupClose = document.getElementById('popupClose');
const popupCloseX = document.getElementById('popupCloseX');
const recommendationsContainer = document.getElementById('recommendationsContainer');

recommendationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('recommenderName').value;
    const text = document.getElementById('recommendationText').value;
    
    // Create new recommendation card
    const newCard = document.createElement('div');
    newCard.className = 'recommendation-card';
    newCard.style.animation = 'fadeInUp 0.5s ease';
    
    newCard.innerHTML = `
        <p class="recommendation-text"><span class="quote-mark">"</span> ${text} <span class="quote-mark">"</span></p>
    `;
    
    // Add new card to the container
    recommendationsContainer.appendChild(newCard);
    
    // Reset form
    recommendationForm.reset();
    
    // Show popup
    popup.classList.add('active');
    
    // Scroll to the new recommendation
    setTimeout(() => {
        newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
});

// Close popup with Ok button
popupClose.addEventListener('click', () => {
    popup.classList.remove('active');
});

// Close popup with X button
popupCloseX.addEventListener('click', () => {
    popup.classList.remove('active');
});

// Close popup when clicking outside
popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards, project items, and recommendation cards
document.querySelectorAll('.skill-card, .project-item, .recommendation-card').forEach(card => {
    observer.observe(card);
});
