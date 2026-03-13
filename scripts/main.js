/* Main JavaScript - Interactions and Animations */

// ==================== Navigation ====================
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

// Show mobile menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

// Hide mobile menu
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

// ==================== Header Scroll Effect ====================
const header = document.getElementById('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.style.boxShadow = 'var(--shadow-md)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScrollY = window.scrollY;
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
    
    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
}

window.addEventListener('scroll', highlightNavLink);

// ==================== Back to Top Button ====================
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ==================== Load More Notes ====================
const loadMoreBtn = document.getElementById('notes-load-more');

if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    displayedNotesCount += 6;
    renderNotes();
  });
}

// ==================== Note Modal ====================
const noteModal = document.getElementById('note-modal');
const modalClose = document.getElementById('modal-close');
const modalOverlay = noteModal?.querySelector('.modal__overlay');
const modalBody = document.getElementById('modal-body');

function openNoteModal(note) {
  if (!noteModal || !modalBody) return;
  
  const categoryColorMap = {
    '大模型': 'rgba(37, 99, 235, 0.1)',
    'AI 工具': 'rgba(245, 158, 11, 0.1)',
    '教育应用': 'rgba(16, 185, 129, 0.1)',
    '技术学习': 'rgba(249, 115, 22, 0.1)'
  };

  const categoryTextColorMap = {
    '大模型': '#2563EB',
    'AI 工具': '#F59E0B',
    '教育应用': '#10B981',
    '技术学习': '#F97316'
  };

  modalBody.innerHTML = `
    <span class="modal__note-category" style="background: ${categoryColorMap[note.category] || 'rgba(16, 185, 129, 0.1)'}; color: ${categoryTextColorMap[note.category] || '#10B981'}">
      ${note.category}
    </span>
    <div class="modal__note-date">${note.date}</div>
    <h2 class="modal__note-title">${note.title}</h2>
    <div class="modal__note-content">
      ${note.content || note.summary}
    </div>
  `;
  
  noteModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeNoteModal() {
  if (!noteModal) return;
  
  noteModal.classList.remove('active');
  document.body.style.overflow = '';
}

if (modalClose) {
  modalClose.addEventListener('click', closeNoteModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', closeNoteModal);
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && noteModal?.classList.contains('active')) {
    closeNoteModal();
  }
});

// ==================== Scroll Animations ====================
function createObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with animation class
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ==================== Smooth Scroll for Anchor Links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== Email Protection ====================
function decodeEmail(element) {
  const encoded = element.getAttribute('data-email');
  if (encoded) {
    const email = atob(encoded);
    element.href = `mailto:${email}`;
  }
}

// ==================== Parallax Effect for Hero Shapes ====================
const heroShapes = document.querySelectorAll('.hero__shape');

if (heroShapes.length > 0) {
  window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    heroShapes.forEach((shape, index) => {
      const speed = (index + 1) * 20;
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      shape.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// ==================== Lazy Load Images ====================
if ('loading' in HTMLImageElement.prototype) {
  // Browser supports native lazy loading
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
  createObserver();
  
  // Add animation class to sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.add('animate-on-scroll');
  });
});

// ==================== Performance: Debounce Scroll Events ====================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll-heavy operations
const debouncedHighlightNavLink = debounce(highlightNavLink, 10);
window.addEventListener('scroll', debouncedHighlightNavLink);

// ==================== Console Easter Egg ====================
console.log('%c欢迎来到小彬的个人主页！', 'color: #2563EB; font-size: 20px; font-weight: bold;');
console.log('%c让教育与技术相遇，让 AI 赋能每一次学习 🚀', 'color: #10B981; font-size: 14px;');
