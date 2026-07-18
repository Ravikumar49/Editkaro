// ── Filter Logic ──
const filterBtns = document.querySelectorAll('.filter-btn');
const videoCards = document.querySelectorAll('.video-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    videoCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'popIn 0.3s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Lightbox Logic ──
const lightbox       = document.getElementById('lightbox');
const lightboxIframe = document.getElementById('lightboxIframe');
const lightboxClose  = document.getElementById('lightboxClose');
const lightboxOverlay = document.getElementById('lightboxOverlay');

// Each card needs a video ID — add data-video to your cards
videoCards.forEach(card => {
  card.addEventListener('click', () => {
    const videoId = card.getAttribute('data-video');
    if (!videoId) return;
    lightboxIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  });
});

// Close on X button or overlay click
function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxIframe.src = ''; // stops the video
  document.body.style.overflow = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});