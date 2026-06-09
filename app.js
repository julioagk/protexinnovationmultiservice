// PROTEX MULTISERVICES - Application Script

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Effect for Header
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('navigation-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // 3. Scroll Fade-in Animations (Intersection Observer)
  const animates = document.querySelectorAll('.fade-in-up');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  animates.forEach(el => {
    observer.observe(el);
  });

  // 4. Quote Form Submit Handler & Modal Success
  const quoteForm = document.getElementById('quote-form');
  const successOverlay = document.getElementById('success-overlay');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  if (quoteForm && successOverlay && closeSuccessBtn) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Stop normal form submit

      // Basic local validation (HTML required handles most of it, but we can do extra checks)
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const service = document.getElementById('form-service').value;
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !service || !message) {
        alert('Please complete all required fields (*).');
        return;
      }

      const submitBtn = document.getElementById('submit-quote-btn');
      const originalBtnText = submitBtn.textContent;
      
      // Disable button and show loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Send to Formspree via AJAX
      fetch("https://formspree.io/f/mojzwggn", {
        method: "POST",
        body: new FormData(quoteForm),
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        if (response.ok) {
          // Show success modal popup
          successOverlay.classList.add('active');
          // Clear the form
          quoteForm.reset();
        } else {
          response.json().then(data => {
            if (data && Object.hasOwn(data, 'errors')) {
              alert(data["errors"].map(error => error["message"]).join(", "));
            } else {
              alert("Oops! There was a problem submitting your form");
            }
          });
        }
      })
      .catch(error => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        alert("Oops! There was a problem submitting your form");
      });
    });

    // Close Modal Event
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('active');
    });

    // Close Modal on clicking overlay background
    successOverlay.addEventListener('click', (e) => {
      if (e.target === successOverlay) {
        successOverlay.classList.remove('active');
      }
    });
  }
});
