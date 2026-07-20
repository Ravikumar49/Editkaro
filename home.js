// ── Mobile Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// ── Email Form ──
const emailForm    = document.getElementById('emailForm');
const emailMessage = document.getElementById('emailMessage');


const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxxgicj3uvWM51x8xi7qrK0UxvKE69r7s6PvBYQpkn-Zl6x1ynCckbfKpWveQbRLzKl/exec';

emailForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('emailInput').value;

  emailMessage.textContent = 'Subscribing...';
  emailMessage.className = 'form-message';

  try {
    await fetch(SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, timestamp: new Date().toISOString() })
    });

    emailMessage.textContent = '✅ You\'re subscribed! Welcome aboard.';
    emailMessage.className = 'form-message success';
    emailForm.reset();
  } catch (err) {
    emailMessage.textContent = '❌ Something went wrong. Please try again.';
    emailMessage.className = 'form-message error';
  }
});