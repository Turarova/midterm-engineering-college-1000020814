// Theme Toggle
(function() {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  
  if (!btn || !icon) return;

  // Get saved theme or default to light
  const savedTheme = localStorage.getItem('ec-theme') || 'light';
  
  // Apply saved theme on page load
  root.setAttribute('data-theme', savedTheme);
  icon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-pressed', savedTheme === 'dark');

  // Toggle theme on button click
  btn.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('ec-theme', newTheme);
    icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', newTheme === 'dark');
  });
})();

// Back to Top Button
(function() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 600) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Initial check
  toggleVisibility();
})();

// Program Filter
(function() {
  const filters = document.querySelectorAll('.program-filter');
  const chips = document.querySelectorAll('.chip');

  if (filters.length === 0 || chips.length === 0) return;

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      const filterValue = filter.dataset.filter;
      
      // Update active state
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      // Filter chips
      chips.forEach(chip => {
        const tags = chip.dataset.tags;
        if (filterValue === 'all' || tags === filterValue) {
          chip.parentElement.classList.remove('d-none');
          chip.classList.remove('hidden');
        } else {
          chip.parentElement.classList.add('d-none');
          chip.classList.add('hidden');
        }
      });
    });
  });
})();

// Registration Form Validation
(function() {
  const form = document.getElementById('registrationForm');
  if (!form) return;

  const registerBtn = document.getElementById('registerBtn');
  const successMessage = document.getElementById('regSuccess');
  const feedback = document.getElementById('regFeedback');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const agreeCheckbox = document.getElementById('agree');

  // Enable submit button when terms are agreed
  if (agreeCheckbox && registerBtn) {
    agreeCheckbox.addEventListener('change', () => {
      registerBtn.disabled = !agreeCheckbox.checked;
    });
  }

  // Password matching validation
  if (confirmPasswordInput && passwordInput) {
    confirmPasswordInput.addEventListener('input', () => {
      if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordInput.setCustomValidity('Passwords must match');
      } else {
        confirmPasswordInput.setCustomValidity('');
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check if form is valid
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      
      if (feedback) {
        feedback.textContent = 'Please fill out all required fields correctly.';
        feedback.classList.remove('d-none');
      }
      return;
    }

    // Form is valid
    form.classList.remove('was-validated');
    
    if (feedback) {
      feedback.classList.add('d-none');
    }

    if (successMessage) {
      successMessage.classList.remove('d-none');
      successMessage.focus();
    }

    // Reset form
    form.reset();
    if (registerBtn) {
      registerBtn.disabled = true;
    }

    // Scroll to success message
    if (successMessage) {
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
})();

// Contact Form Validation
(function() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successMessage = document.getElementById('contactSuccess');
  const errorMessage = document.getElementById('contactError');
  const feedback = document.getElementById('contactFeedback');
  const quizInput = document.getElementById('cQuiz');
  const honeypot = document.getElementById('hp');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Hide previous messages
    if (successMessage) successMessage.classList.add('d-none');
    if (errorMessage) errorMessage.classList.add('d-none');

    // Check honeypot (bot detection)
    if (honeypot && honeypot.value !== '') {
      if (errorMessage) {
        errorMessage.classList.remove('d-none');
        errorMessage.focus();
      }
      return;
    }

    // Check anti-spam quiz
    if (quizInput && parseInt(quizInput.value) !== 7) {
      quizInput.setCustomValidity('Incorrect answer');
      form.classList.add('was-validated');
      return;
    } else if (quizInput) {
      quizInput.setCustomValidity('');
    }

    // Check if form is valid
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      
      if (feedback) {
        feedback.textContent = 'Please fill out all required fields correctly.';
      }
      return;
    }

    // Form is valid - simulate sending
    form.classList.remove('was-validated');
    
    if (successMessage) {
      successMessage.classList.remove('d-none');
      successMessage.focus();
    }

    // Reset form
    form.reset();

    // Scroll to success message
    if (successMessage) {
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
})();

// News Filter (Student Life page)
(function() {
  const filterButtons = document.querySelectorAll('.news-filter');
  const articles = document.querySelectorAll('#newsGrid article');

  if (filterButtons.length === 0 || articles.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Filter articles
      articles.forEach(article => {
        const tags = article.dataset.tags || '';
        if (filter === 'all' || tags.includes(filter)) {
          article.classList.remove('d-none');
        } else {
          article.classList.add('d-none');
        }
      });
    });
  });
})();

// Update copyright year
(function() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
})();

// Smooth scroll for anchor links
(function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#" or empty
      if (href === '#' || href === '') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.offsetTop - navHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

// Active nav link on scroll
(function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length === 0 || navLinks.length === 0) return;

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
})();