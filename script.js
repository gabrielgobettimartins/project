import './style.css'

// ====================================
// CRIAÇÃO DE PARTÍCULAS ROMÂNTICAS
// ====================================
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = window.innerWidth < 768 ? 15 : 25;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Posição aleatória
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';

    // Delay de animação aleatório
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (Math.random() * 4 + 6) + 's';

    // Tamanho aleatório
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    particlesContainer.appendChild(particle);
  }
}

// ====================================
// BOTÃO INTERATIVO COM MENSAGEM SECRETA
// ====================================
function setupLoveButton() {
  const button = document.getElementById('loveButton');
  const secretMessage = document.getElementById('secretMessage');
  let isRevealed = false;

  button.addEventListener('click', () => {
    if (!isRevealed) {
      // Revelar mensagem
      secretMessage.classList.add('show');
      button.textContent = 'Esconder mensagem';
      isRevealed = true;

      // Adicionar confete de corações
      createHeartConfetti();
    } else {
      // Esconder mensagem
      secretMessage.classList.remove('show');
      button.textContent = 'Clique aqui para uma surpresa';
      isRevealed = false;
    }
  });
}

// ====================================
// CONFETE DE CORAÇÕES
// ====================================
function createHeartConfetti() {
  const colors = ['#FFB6C1', '#E6B3E6', '#FFDAB9', '#D8BFD8'];
  const heartCount = 20;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '-50px';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.zIndex = '9999';
    heart.style.pointerEvents = 'none';
    heart.style.animation = `fallHeart ${Math.random() * 2 + 3}s ease-in forwards`;
    heart.style.animationDelay = (i * 0.1) + 's';

    document.body.appendChild(heart);

    // Remover após animação
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
}

// Adicionar animação de queda de corações
const style = document.createElement('style');
style.textContent = `
  @keyframes fallHeart {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ====================================
// EFEITO DE BRILHO NAS BORDAS
// ====================================
function addShimmerEffect() {
  const elements = document.querySelectorAll('.timeline-item, .main-message, .photo-frame');

  elements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s ease';
      this.style.borderColor = '#FFB6C1';
    });

    element.addEventListener('mouseleave', function() {
      this.style.borderColor = '';
    });
  });
}

// ====================================
// SCROLL SUAVE PARA ANIMAÇÕES
// ====================================
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
  });
}

// ====================================
// INICIALIZAÇÃO
// ====================================
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  setupLoveButton();
  addShimmerEffect();
  setupScrollAnimations();

  // Adicionar efeito de cursor personalizado em dispositivos com mouse
  if (window.matchMedia('(hover: hover)').matches) {
    document.body.style.cursor = 'default';
  }

  console.log('💕 Site carregado com amor! 💕');
});
