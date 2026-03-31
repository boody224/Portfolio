// ===================================
// AI Card Special Effects
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const aiCard = document.querySelector('.ai-special-card');
    if (!aiCard) return;

    // Create Neural Network
    createNeuralNetwork(aiCard);
    
    // Create Particles
    createAIParticles(aiCard);
    
    // Create Digital Rain
    createDigitalRain(aiCard);
    
    // Create Glow Orb
    createGlowOrb(aiCard);
    
    // Create Hologram Effect
    createHologram(aiCard);
    
    // Create Circuit Board
    createCircuit(aiCard);
    
    console.log('%c🤖 AI Special Effects Loaded!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
});

// ===================================
// Neural Network Animation
// ===================================
function createNeuralNetwork(container) {
    const network = document.createElement('div');
    network.className = 'ai-neural-network';
    
    // Create nodes
    const nodeCount = 8;
    const nodes = [];
    
    for (let i = 0; i < nodeCount; i++) {
        const node = document.createElement('div');
        node.className = 'ai-node';
        node.style.left = Math.random() * 100 + '%';
        node.style.top = Math.random() * 100 + '%';
        node.style.animationDelay = Math.random() * 2 + 's';
        network.appendChild(node);
        nodes.push({
            element: node,
            x: parseFloat(node.style.left),
            y: parseFloat(node.style.top)
        });
    }
    
    // Create connections between nodes
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const distance = Math.sqrt(
                Math.pow(nodes[j].x - nodes[i].x, 2) + 
                Math.pow(nodes[j].y - nodes[i].y, 2)
            );
            
            // Only connect nearby nodes
            if (distance < 50) {
                const connection = document.createElement('div');
                connection.className = 'ai-connection';
                
                const angle = Math.atan2(
                    nodes[j].y - nodes[i].y,
                    nodes[j].x - nodes[i].x
                ) * 180 / Math.PI;
                
                connection.style.left = nodes[i].x + '%';
                connection.style.top = nodes[i].y + '%';
                connection.style.width = distance + '%';
                connection.style.transform = `rotate(${angle}deg)`;
                connection.style.animationDelay = Math.random() * 3 + 's';
                
                network.appendChild(connection);
            }
        }
    }
    
    container.appendChild(network);
}

// ===================================
// AI Particles
// ===================================
function createAIParticles(container) {
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'ai-particle';
        
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const endX = (Math.random() - 0.5) * 100;
        const endY = (Math.random() - 0.5) * 100;
        
        particle.style.left = startX + '%';
        particle.style.top = startY + '%';
        particle.style.setProperty('--tx', endX + 'px');
        particle.style.setProperty('--ty', endY + 'px');
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(particle);
        
        setTimeout(() => particle.remove(), 4000);
    }, 800);
}

// ===================================
// Digital Rain
// ===================================
function createDigitalRain(container) {
    const rain = document.createElement('div');
    rain.className = 'ai-digital-rain';
    
    const symbols = ['0', '1', 'AI', '⚡', '🤖', '◆', '●', '■'];
    
    setInterval(() => {
        const drop = document.createElement('div');
        drop.className = 'ai-rain-drop';
        drop.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDuration = (Math.random() * 2 + 2) + 's';
        drop.style.animationDelay = Math.random() * 1 + 's';
        
        rain.appendChild(drop);
        
        setTimeout(() => drop.remove(), 3000);
    }, 500);
    
    container.appendChild(rain);
}

// ===================================
// Glow Orb
// ===================================
function createGlowOrb(container) {
    const orb = document.createElement('div');
    orb.className = 'ai-glow-orb';
    container.appendChild(orb);
}

// ===================================
// Hologram Effect
// ===================================
function createHologram(container) {
    const hologram = document.createElement('div');
    hologram.className = 'ai-hologram';
    container.appendChild(hologram);
}

// ===================================
// Circuit Board
// ===================================
function createCircuit(container) {
    const circuit = document.createElement('div');
    circuit.className = 'ai-circuit';
    container.appendChild(circuit);
}

// ===================================
// Mouse Move Effect
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const aiCard = document.querySelector('.ai-special-card');
    if (!aiCard) return;
    
    aiCard.addEventListener('mousemove', (e) => {
        const rect = aiCard.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        
        aiCard.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-10px) scale(1.05)`;
    });
    
    aiCard.addEventListener('mouseleave', () => {
        aiCard.style.transform = '';
    });
});

// ===================================
// Click Effect - Brain Wave
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const aiCard = document.querySelector('.ai-special-card');
    if (!aiCard) return;
    
    aiCard.addEventListener('click', (e) => {
        const rect = aiCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create ripple effect
        for (let i = 0; i < 3; i++) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '10px';
            ripple.style.height = '10px';
            ripple.style.borderRadius = '50%';
            ripple.style.border = '2px solid rgba(99, 102, 241, 0.8)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = `aiRipple ${1 + i * 0.3}s ease-out forwards`;
            ripple.style.animationDelay = i * 0.1 + 's';
            
            aiCard.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 2000);
        }
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes aiRipple {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
