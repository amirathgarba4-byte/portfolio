/* ============ CURSEUR ============ */
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, .project-card, .cert-card, .skill-panel').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* ============ AUDIO ============ */
const audio = document.getElementById('bg-audio');
const audioBtn = document.getElementById('audio-toggle');
let audioStarted = false;

function startAudio() {
  if (!audioStarted) {
    audio.volume = 0.25;
    audio.play().catch(() => {});
    audioStarted = true;
    audioBtn.classList.add('active');
    document.removeEventListener('click', startAudio);
    document.removeEventListener('scroll', startAudio);
  }
}
document.addEventListener('click', startAudio);
document.addEventListener('scroll', startAudio);

audioBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (audio.paused) {
    audio.play();
    audioBtn.textContent = '♪';
    audioBtn.classList.add('active');
  } else {
    audio.pause();
    audioBtn.textContent = '✕';
    audioBtn.classList.remove('active');
  }
});

/* ============ FADE BLOCK AU SCROLL ============ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-block').forEach(el => observer.observe(el));

/* ============ PARALLAX DISCRET SUR BLOCS ============ */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.querySelectorAll('.floating-blocks span').forEach((block, i) => {
    const speed = (i + 1) * 0.3;
    block.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});