const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', function () {
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            reveal.classList.add('active');
        }
    });
});
    
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    counter.innerText = '0';

    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {
            counter.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };
    
    updateCounter();
});

const themeToggle = document.getElementById('themeToggle');

let darkMode = false;

themeToggle.addEventListener('click', () => {
    darkMode = !darkMode;

    document.body.classList.toggle('dark');

    if (darkMode) {
        themeToggle.innerHTML = '☀️';
    } else {
        themeToggle.innerHTML = '🌙';
    }
});

window.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass-card');

    cards.forEach(card => {
        const x = (window.innerWidth / 2 - e.pageX) / 30;
        const y = (window.innerHeight / 2 - e.pageY) / 30;

        card.computedStyleMap.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
    });
});