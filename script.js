// Loading screen timer
window.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const valentineScreen = document.getElementById('valentine-screen');
    
    // Show valentine screen after 3 seconds
    setTimeout(() => {
        loadingScreen.classList.remove('active');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            valentineScreen.classList.add('active');
            createFloatingHearts();
        }, 500);
    }, 3000);
});

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.querySelectorAll('.floating-hearts');
    const heartEmojis = ['💕', '💖', '💗', '💝', '💘', '💞'];
    
    heartsContainer.forEach(container => {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.position = 'absolute';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                heart.style.opacity = '0.4';
                heart.style.animation = `float-heart ${Math.random() * 3 + 5}s infinite ease-in-out`;
                heart.style.animationDelay = Math.random() * 2 + 's';
                container.appendChild(heart);
            }, i * 500);
        }
    });
}

// Open envelope button - transition to envelope screen
function openEnvelope() {
    const valentineScreen = document.getElementById('valentine-screen');
    const envelopeScreen = document.getElementById('envelope-screen');
    
    valentineScreen.classList.remove('active');
    setTimeout(() => {
        valentineScreen.style.display = 'none';
        envelopeScreen.classList.add('active');
        createFloatingHearts(); // Add hearts to envelope screen too
    }, 500);
}

// Envelope click - open and reveal letter
document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    let isOpen = false;
    
    if (envelope) {
        envelope.addEventListener('click', () => {
            if (!isOpen) {
                envelope.classList.add('open');
                isOpen = true;
                
                // Show letter after envelope opens
                setTimeout(() => {
                    letter.classList.add('show');
                    // Scroll to letter smoothly
                    letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 1000);
            }
        });
    }
});

// Add sparkle effect on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) { // Only create sparkles occasionally
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '20px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.5) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Easter egg: Press heart keys to show special message
let heartSequence = '';
const secretCode = 'iloveyou';

document.addEventListener('keypress', (e) => {
    heartSequence += e.key.toLowerCase();
    
    if (heartSequence.includes(secretCode)) {
        showSecretMessage();
        heartSequence = '';
    }
    
    // Reset if sequence gets too long
    if (heartSequence.length > 20) {
        heartSequence = '';
    }
});

function showSecretMessage() {
    const message = document.createElement('div');
    message.textContent = '💕 I love you too! You found the secret! 💕';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.background = 'white';
    message.style.padding = '30px 50px';
    message.style.borderRadius = '20px';
    message.style.fontSize = '24px';
    message.style.fontWeight = 'bold';
    message.style.color = '#e91e8c';
    message.style.boxShadow = '0 10px 40px rgba(233, 30, 140, 0.3)';
    message.style.zIndex = '10000';
    message.style.animation = 'slideUp 0.5s ease';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            message.remove();
        }, 500);
    }, 3000);
}

// Add fade out animation
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(fadeStyle);
