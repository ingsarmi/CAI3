const canvas = document.getElementById('constellation-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

// Configuración de las Constelaciones
const properties = {
    particleColor: 'rgba(255, 215, 0, 1)', // Oro
    lineColor: 'rgba(255, 215, 0, 0.2)',   // Líneas doradas tenues
    particleCount: 60,                     // Cantidad de estrellas (ajustar si es lento)
    connectionDistance: 150,               // Distancia para conectar líneas
    speed: 0.3                             // Velocidad de movimiento (Lento y majestuoso)
};

// Ajustar tamaño del canvas
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

// Clase Estrella
class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * properties.speed;
        this.vy = (Math.random() - 0.5) * properties.speed;
        this.size = Math.random() * 2 + 1; // Tamaño variable
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Rebotar en los bordes
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.fillStyle = properties.particleColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Inicializar
function init() {
    resize();
    particles = [];
    for (let i = 0; i < properties.particleCount; i++) {
        particles.push(new Particle());
    }
}

// Bucle de Animación
function animate() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Dibujar líneas (Constelaciones)
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < properties.connectionDistance) {
                ctx.beginPath();
                ctx.strokeStyle = properties.lineColor;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
    }
    requestAnimationFrame(animate);
}

// Event Listeners
window.addEventListener('resize', () => {
    resize();
    init();
});

init();
animate();