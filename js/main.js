const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');
const backToTopButton = document.querySelector('.back-to-top');

if (menuButton && mainNav) {
  function closeMenu() {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }

    if (!mainNav.contains(target) && !menuButton.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    const targetElement = targetId ? document.querySelector(targetId) : null;

    if (!targetElement) {
      return;
    }

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

window.addEventListener('scroll', () => {
  const shouldElevate = window.scrollY > 10;
  if (header) {
    header.classList.toggle('scrolled', shouldElevate);
  }

  if (backToTopButton) {
    backToTopButton.classList.toggle('show', window.scrollY > 300);
  }
});

document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-question');
  if (!question) {
    return;
  }

  question.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    question.setAttribute('aria-expanded', String(isOpen));

    const answer = item.querySelector('.faq-answer');
    if (answer) {
      answer.setAttribute('aria-hidden', String(!isOpen));
    }
  });
});

if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  return /^[+\d\s()-]{6,20}$/.test(value);
}

document.querySelectorAll('.contact-form').forEach((form) => {
  const status = form.querySelector('.form-status');

  form.addEventListener('submit', (event) => {
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const phone = form.querySelector('#phone');
    const message = form.querySelector('#message');

    const errors = [];

    if (!name || !name.value.trim()) errors.push('Unesite ime i prezime.');
    if (!email || !isValidEmail(email.value.trim())) errors.push('Unesite ispravan email.');
    if (!phone || !isValidPhone(phone.value.trim())) errors.push('Unesite ispravan telefon.');
    if (!message || message.value.trim().length < 10) errors.push('Poruka mora imati najmanje 10 karaktera.');

    if (status) {
      status.classList.remove('error', 'success');
    }

    if (errors.length > 0) {
      event.preventDefault();
      if (status) {
        status.classList.add('error');
        status.textContent = errors[0];
      }
      return;
    }

    if (status) {
      status.classList.add('success');
      status.textContent = 'Forma je spremna za slanje preko vaseg email klijenta.';
    }
  });
});

