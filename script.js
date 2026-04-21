document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('card');
    let isFlipped = false;
    
    // Flip card on click
    card.addEventListener('click', () => {
        isFlipped = !isFlipped;
        
        if (isFlipped) {
            card.classList.add('is-flipped');
            card.style.transform = ''; // Let CSS class handle the 180deg flip
            createParticles();
        } else {
            card.classList.remove('is-flipped');
        }
    });

    // 3D Tilt effect
    card.addEventListener('mousemove', (e) => {
        if (isFlipped) return; // Disable tilt when flipped for easier reading
        
        const cardRect = card.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateX = (mouseY / (cardRect.height / 2)) * -10;
        const rotateY = (mouseX / (cardRect.width / 2)) * 10;
        
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        if (!isFlipped) {
            card.style.transform = `rotateX(0deg) rotateY(0deg)`;
            setTimeout(() => {
                if (!isFlipped) card.style.transform = '';
            }, 800); // clear after transition
        }
    });

    // Create particles effect when opened
    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Add SVG heart
            particle.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

            // Random size, position, and colors
            const size = Math.random() * 12 + 8; // Slightly larger for hearts
            const x = window.innerWidth / 2;
            const y = window.innerHeight / 2;
            
            const colors = ['#ff6b6b', '#fca5a5', '#fff', '#fbbf24', '#f472b6'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.color = color;
            particle.style.filter = `drop-shadow(0 0 ${size / 2}px ${color})`;
            
            document.body.appendChild(particle);
            
            // Animate
            const duration = Math.random() * 1500 + 1000;
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 150 + 50;
            
            const destinationX = x + Math.cos(angle) * velocity * (Math.random() * 2 + 1);
            const destinationY = y + Math.sin(angle) * velocity * (Math.random() * 2 + 1);
            
            particle.animate([
                { transform: `translate(-50%, -50%) scale(0)`, opacity: 1 },
                { transform: `translate(${destinationX - x}px, ${destinationY - y}px) scale(1)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                fill: 'forwards'
            });
            
            setTimeout(() => {
                particle.remove();
            }, duration);
        }
    }
});
