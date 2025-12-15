// Partículas flutuantes (pequenas bolhas/estrelas)
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particlesArray = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedY = Math.random() * 1 - 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.opacity = Math.random();
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
  }
  draw() {
    ctx.fillStyle = `rgba(255, 223, 186, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
  }
}

function init() {
  for(let i=0; i<120; i++){
    particlesArray.push(new Particle());
  }
}
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

init();
animate();

// Redimensionamento
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
