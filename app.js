const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const progress = document.querySelector('.scroll-progress');
const toTop = document.querySelector('.to-top');
const cursorGlow = document.querySelector('.cursor-glow');
const counters = document.querySelectorAll('.counter');
const revealItems = document.querySelectorAll('.reveal');
const memberCards = document.querySelectorAll('.member-card');
const selectedMember = document.querySelector('#selected-member');
const selectedRole = document.querySelector('#selected-role');
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const tiltCards = document.querySelectorAll('[data-tilt]');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${scrolled}%`;
  toTop.classList.toggle('visible', scrollTop > 500);

  const currentSection = [...document.querySelectorAll('section[id]')]
    .reverse()
    .find((section) => scrollTop >= section.offsetTop - 140);

  if (currentSection) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection.id}`);
    });
  }
});

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('mousemove', (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 80));

    const updateCounter = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(updateCounter);
    };

    updateCounter();
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

memberCards.forEach((card) => {
  card.addEventListener('click', () => {
    memberCards.forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    selectedMember.textContent = card.dataset.member.charAt(0).toUpperCase() + card.dataset.member.slice(1);
    selectedRole.textContent = card.dataset.role;
  });
});

if (memberCards.length) {
  memberCards[0].classList.add('active');
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      const shouldShow = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !shouldShow);
    });
  });
});

tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
});

const createDigitalRain = () => {
  const symbols = ['æ', 'SYNK', 'MY', 'AI', '∞', 'L'];
  const layer = document.createElement('div');
  layer.className = 'digital-rain';
  document.body.appendChild(layer);

  for (let i = 0; i < 26; i += 1) {
    const item = document.createElement('span');
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.animationDuration = `${6 + Math.random() * 8}s`;
    item.style.animationDelay = `${Math.random() * 7}s`;
    layer.appendChild(item);
  }
};

createDigitalRain();

const style = document.createElement('style');
style.textContent = `
  .digital-rain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: -1;
  }
  .digital-rain span {
    position: absolute;
    top: -10vh;
    color: rgba(233, 255, 47, 0.24);
    font-family: 'Orbitron', system-ui, sans-serif;
    font-size: 0.78rem;
    animation: fall linear infinite;
    text-shadow: 0 0 14px rgba(70, 230, 255, 0.3);
  }
  @keyframes fall {
    to { transform: translateY(120vh) rotate(24deg); opacity: 0; }
  }
`;
document.head.appendChild(style);
