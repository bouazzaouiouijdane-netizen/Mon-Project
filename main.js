// ====== SMOOTH SCROLL ======
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ====== ANIMATION AU SCROLL ======
const sections = document.querySelectorAll('.section');

const options = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});

// ====== BACK TO TOP BUTTON ======
const backToTop = document.createElement('div');
backToTop.id = 'back-to-top';
backToTop.innerHTML = '↑';
document.body.appendChild(backToTop);

backToTop.style.position = 'fixed';
backToTop.style.bottom = '30px';
backToTop.style.right = '30px';
backToTop.style.background = '#ff6b6b';
backToTop.style.color = '#fff';
backToTop.style.padding = '10px 15px';
backToTop.style.borderRadius = '50%';
backToTop.style.cursor = 'pointer';
backToTop.style.fontSize = '1.5rem';
backToTop.style.display = 'none';
backToTop.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
backToTop.style.transition = '0.3s';

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ====== MENU STICKY CHANGE COLOR ======
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = '#111';
        header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    } else {
        header.style.backgroundColor = '#1f1f1f';
        header.style.boxShadow = 'none';
    }
});

// ====== ANIMATION CARTES PROJETS ======
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
});

// ====== ANIMATION BOUTON CONTACT ======
const contactBtn = document.querySelectorAll('.btn');

contactBtn.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.1)';
        btn.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = 'none';
    });
});
