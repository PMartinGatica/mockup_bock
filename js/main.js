/* ═══════════════════════════════════════════════════════════════
   CerroView - JavaScript Functionality
   ═══════════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════════════════════
// HEADER & MOBILE MENU
// ═══════════════════════════════════════════════════════════════

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');

    if (menu.classList.contains('open')) {
        menu.classList.remove('open');
        btn.classList.remove('open');
        btn.innerHTML = '<i class="fas fa-bars"></i>';
    } else {
        menu.classList.add('open');
        btn.classList.add('open');
        btn.innerHTML = '<i class="fas fa-times"></i>';
    }
}

document.addEventListener('click', function(e) {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');

    if (menu && menu.classList.contains('open')) {
        if (!menu.contains(e.target) && !btn.contains(e.target)) {
            toggleMobileMenu();
        }
    }
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('.site-header');
    if (header) {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// ═══════════════════════════════════════════════════════════════
// SMOOTH SCROLL & INIT
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  initScrollAnimations();
  initTabSystem();
  initAccordion();
});

// ═══════════════════════════════════════════════════════════════
// SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════════════════

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { root: null, rootMargin: '0px', threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach((element) => {
    observer.observe(element);
  });
}

// ═══════════════════════════════════════════════════════════════
// TAB SYSTEM
// ═══════════════════════════════════════════════════════════════

let currentTab = 'senderos';

function switchTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.add('hidden');
  });
  document.querySelectorAll('.tab-button').forEach(button => {
    button.classList.remove('active');
  });

  const selectedContent = document.getElementById('content-' + tabName);
  if (selectedContent) selectedContent.classList.remove('hidden');

  const selectedButton = document.getElementById('tab-' + tabName);
  if (selectedButton) selectedButton.classList.add('active');

  currentTab = tabName;
}

function initTabSystem() {
  switchTab('senderos');
}

// ═══════════════════════════════════════════════════════════════
// ACCORDION
// ═══════════════════════════════════════════════════════════════

let currentAccordion = null;

function toggleAccordion(id) {
  const content = document.getElementById('content-' + id);
  const icon = document.getElementById('icon-' + id);

  if (!content || !icon) return;

  if (currentAccordion === id) {
    content.classList.remove('open');
    content.style.maxHeight = '0';
    icon.classList.remove('rotate', 'fa-minus');
    icon.classList.add('fa-plus');
    currentAccordion = null;
  } else {
    if (currentAccordion) {
      const prevContent = document.getElementById('content-' + currentAccordion);
      const prevIcon = document.getElementById('icon-' + currentAccordion);
      if (prevContent && prevIcon) {
        prevContent.classList.remove('open');
        prevContent.style.maxHeight = '0';
        prevIcon.classList.remove('rotate', 'fa-minus');
        prevIcon.classList.add('fa-plus');
      }
    }

    content.classList.add('open');
    content.style.maxHeight = content.scrollHeight + 'px';
    icon.classList.add('rotate');
    icon.classList.remove('fa-plus');
    icon.classList.add('fa-minus');
    currentAccordion = id;
  }
}

function initAccordion() {
  const accordions = ['clima', 'senderos-tips', 'emergencias'];
  accordions.forEach(id => {
    const content = document.getElementById('content-' + id);
    if (content) content.style.maxHeight = '0';
  });
}

// ═══════════════════════════════════════════════════════════════
// COPY WIFI PASSWORD
// ═══════════════════════════════════════════════════════════════

function copyWifiPassword() {
  const password = document.getElementById('wifi-password').textContent;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(password)
      .then(() => showToast('Contrase\u00f1a copiada al portapapeles!'))
      .catch(() => copyToClipboardFallback(password));
  } else {
    copyToClipboardFallback(password);
  }
}

function copyToClipboardFallback(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.select();

  try {
    if (document.execCommand('copy')) {
      showToast('Contrase\u00f1a copiada al portapapeles!');
    } else {
      showToast('Error al copiar. Copia manualmente: ' + text, 'error');
    }
  } catch (err) {
    showToast('Error al copiar. Copia manualmente: ' + text, 'error');
  }

  document.body.removeChild(textArea);
}

// ═══════════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════════════════════

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;

  if (type === 'success') {
    toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg transition-transform duration-300 z-[10000]';
  } else if (type === 'error') {
    toast.className = 'fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg transition-transform duration-300 z-[10000]';
  }

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ═══════════════════════════════════════════════════════════════
// LANGUAGE SELECTOR (placeholder)
// ═══════════════════════════════════════════════════════════════

function setLanguage(lang) {
  console.log('Language set to:', lang);
  // i18n system can be added here
}

// ═══════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

window.addEventListener('online', function() {
  console.log('Connected');
});

window.addEventListener('offline', function() {
  showToast('Sin conexi\u00f3n a Internet', 'error');
});
