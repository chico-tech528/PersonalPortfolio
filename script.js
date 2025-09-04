const navLinks = document.querySelectorAll('nav ul.links li a');
const sections = document.querySelectorAll('section');
const menuIcon = document.querySelector('.menu-icon');
const nav = document.querySelector('nav');
const buttons = document.querySelectorAll('.btn');

// Smooth scrolling on nav link click
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - nav.offsetHeight,
                behavior: 'smooth'
            });
        }
    });
});

// Change nav link color based on active section in viewport
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - nav.offsetHeight - 10;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
    // Highlight active section
    sections.forEach(section => section.classList.remove('active-section'));
    if (current) {
        document.getElementById(current).classList.add('active-section');
    }
});

// Responsive menu toggle with menu bar icon
if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuIcon.classList.toggle('open');
    });
}

// Button click animations
buttons.forEach(button => {
    button.addEventListener('click', () => {
        button.classList.add('clicked');
        setTimeout(() => {
            button.classList.remove('clicked');
        }, 300);
    });
});


function myfunction(){
    const btnBox = document.querySelector('.btn-box');
    const existingMessage = btnBox.querySelector('.hire-message');
    if (existingMessage) {
        existingMessage.remove();
    } else {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'hire-message';
        messageDiv.innerHTML = "why should hire me? because i'm proficient in the technical as well as in the soft skills.";
        messageDiv.style.marginTop = '10px';
        messageDiv.style.color = '#09340bff';
        messageDiv.style.fontSize = '14px';
        btnBox.appendChild(messageDiv);
    }
}

function myfunction1(){
    const btnBox = document.querySelector('.btn-box');
    const existingMessage = btnBox.querySelector('.contact-message');
    if (existingMessage) {
        existingMessage.remove();
    } else {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'contact-message';
        messageDiv.innerHTML = "contact me at dineshpenumudi45@gmail.com call:9603226850";
        messageDiv.style.marginTop = '10px';
        messageDiv.style.color = '#fff';
        messageDiv.style.fontSize = '14px';
        btnBox.appendChild(messageDiv);
    }
}

// Resume modal functions
function resume() {
    const modal = document.getElementById('resumeModal');
    modal.style.display = 'block';
}

function closeResume() {
    const modal = document.getElementById('resumeModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('resumeModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}



