// Simple Scene Manager
class SceneManager {
    constructor() {
        this.currentScene = null;
    }
    
    showScene(sceneId) {
        if (this.currentScene) {
            this.currentScene.classList.remove('active');
        }
        this.currentScene = document.getElementById(sceneId);
        if (this.currentScene) {
            this.currentScene.classList.add('active');
        }
    }
    
    transitionTo(sceneId, callback) {
        if (this.currentScene) {
            this.currentScene.classList.add('fade-out');
            setTimeout(() => {
                this.showScene(sceneId);
                if (callback) callback();
            }, 800);
        }
    }
}

const sceneManager = new SceneManager();

// Particle effect (optional)
function createParticles(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '5px';
        particle.style.height = '5px';
        particle.style.background = '#FFD700';
        particle.style.borderRadius = '50%';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 3;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        
        let opacity = 1;
        const animate = () => {
            particle.style.transform = `translate(${vx * 10}px, ${vy * 10}px)`;
            particle.style.opacity = opacity;
            opacity -= 0.05;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}