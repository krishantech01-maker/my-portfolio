// 1. Button Click Alert Logic (Sirf home page ke connect button ke liye)
const connectBtn = document.querySelector('.profile-card .pro-btn');
if (connectBtn) {
    // Agar hum contact-form ke andar nahi hain tabhi alert chalao
    if (!connectBtn.closest('.contact-form')) {
        connectBtn.addEventListener('click', function(event) {
            event.preventDefault(); 
            alert("Thank you Krishan Kumar se connect karne ke liye! 🎉");
        });
    }
}


// 2. Pro Feature: Dynamic Interactive Background Shift
document.body.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    document.body.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, var(--bg-card) 0%, var(--bg-primary) 70%)`;
});

// 3. Dark/Light Mode Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        themeToggleBtn.textContent = '☀️';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeToggleBtn.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        } else {
            themeToggleBtn.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// 4. Pro Feature: Auto-Typing Effect for Subtitle
const textToType = "Frontend Developer & Cyber Security Enthusiast";
const typingElement = document.getElementById('typing-text');
let index = 0;

if (typingElement) {
    function typeEffect() {
        if (index < textToType.length) {
            typingElement.textContent += textToType.charAt(index);
            index++;
            setTimeout(typeEffect, 50);
        }
    }
    window.addEventListener('DOMContentLoaded', typeEffect);
}

// 5. Pro Feature: Interactive Project Card Click Details
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const projectName = card.querySelector('.project-name').textContent;
        alert(`Opening details for: ${projectName}\n\n(Note: Internship me aap yahan project ka GitHub link connect karenge!)`);
    });
});
