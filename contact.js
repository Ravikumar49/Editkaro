const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxxgicj3uvWM51x8xi7qrK0UxvKE69r7s6PvBYQpkn-Zl6x1ynCckbfKpWveQbRLzKl/exec';

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const submitBtn   = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    name:      document.getElementById('name').value,
    email:     document.getElementById('email').value,
    phone:     document.getElementById('phone').value,
    service:   document.getElementById('service').value,
    message:   document.getElementById('message').value,
    timestamp: new Date().toISOString()
  };

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    formMessage.textContent = '✅ Message sent! We\'ll get back to you within 24 hours.';
    formMessage.className = 'form-message success';
    contactForm.reset();
  } catch (err) {
    formMessage.textContent = '❌ Something went wrong. Please try again or email us directly.';
    formMessage.className = 'form-message error';
  } finally {
    submitBtn.textContent = 'Send Message →';
    submitBtn.disabled = false;
  }
});