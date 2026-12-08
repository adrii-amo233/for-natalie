const startBtn = document.getElementById('startBtn');
    const noteBtn = document.getElementById('noteBtn');
    const extraNote = document.getElementById('extraNote');
    const heartBtn = document.getElementById('heartBtn');

    startBtn.addEventListener('click', () => {
      document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
      burstHearts(9);
    });

    noteBtn.addEventListener('click', () => {
      const isOpen = extraNote.classList.toggle('show');
      noteBtn.setAttribute('aria-expanded', String(isOpen));
      noteBtn.textContent = isOpen ? 'That’s everything ♡' : 'There’s one more thing…';
      if (isOpen) burstHearts(5);
    });

    heartBtn.addEventListener('click', () => {
      burstHearts(24);
      heartBtn.textContent = 'A little love, sent with care ♥';
    });

    function burstHearts(count) {
      const symbols = ['♥', '♡', '❤'];
      for (let i = 0; i < count; i++) {
        const heart = document.createElement('span');
        heart.className = 'float-heart';
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = (8 + Math.random() * 84) + 'vw';
        heart.style.bottom = (-10 + Math.random() * 12) + 'vh';
        heart.style.fontSize = (14 + Math.random() * 20) + 'px';
        heart.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
        heart.style.animationDelay = (Math.random() * .35) + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3200);
      }
    }

// Tap a gallery photo to open it; tap the close button or backdrop to dismiss.
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.photo-card').forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.full;
    photoLightbox.classList.add('open');
    photoLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

function closePhotoLightbox() {
  photoLightbox.classList.remove('open');
  photoLightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closePhotoLightbox);
photoLightbox.addEventListener('click', (event) => {
  if (event.target === photoLightbox) closePhotoLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePhotoLightbox();
});
