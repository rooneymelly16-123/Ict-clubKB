document.addEventListener('DOMContentLoaded', function() {
    const leaderCards = document.querySelectorAll('.leader-card');
    const aboutCards = document.querySelectorAll('.about-card');

    const observerOptions = {
        threshold: 0.1,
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

    aboutCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });

    leaderCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    const bootcampBtn = document.querySelector('.bootcamp-btn');
    if (bootcampBtn) {
        bootcampBtn.addEventListener('click', function(e) {
            console.log('Navigating to Bootcamp website...');
        });
    }

    const logoShield = document.querySelector('.logo-shield');
    if (logoShield) {
        logoShield.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        logoShield.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});
