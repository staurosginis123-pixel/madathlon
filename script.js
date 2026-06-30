/* =========================================================
   MAD ATH STREET BAR — script.js
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Έτος στο footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile Nav (burger) ---------- */
  const nav     = document.querySelector('.nav');
  const burger  = document.getElementById('burger');
  const links   = document.getElementById('navLinks');

  function closeMenu(){
    nav.classList.remove('open');
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  // κλείσιμο μενού όταν πατάς ένα link
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  // κλείσιμο όταν πατάς εκτός του μενού
  document.addEventListener('click', (e) => {
    if (links.classList.contains('open') && !links.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });

  /* ---------- Λογότυπο πάνω-αριστερά -> κορυφή σελίδας ---------- */
  const brand = document.querySelector('.nav__brand');
  if (brand) brand.addEventListener('click', (e) => {
    e.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------- LIGHTBOX (gallery) ---------- */
  // Σειρά ίδια με τα <button data-i> στο HTML
  const images = [
    { src: 'images/IMG_2016.jpeg', alt: 'MAD ATH Street Bar — βραδιά' },
    { src: 'images/IMG_1090.jpeg', alt: 'MAD ATH — φωτεινή πινακίδα' },
    { src: 'images/IMG_1088.jpeg', alt: 'MAD ATH — bartender' },
    { src: 'images/IMG_1574.jpeg', alt: 'MAD ATH — η ομάδα του bar' },
    { src: 'images/IMG_1577.jpeg', alt: 'MAD ATH — φτιάχνοντας cocktail' },
    { src: 'images/IMG_2107.jpeg', alt: 'MAD ATH Street Bar — έξω' },
    { src: 'images/IMG_1105.jpeg', alt: 'MAD ATH — εσωτερικό με γκράφιτι' },
    { src: 'images/IMG_1277.jpeg', alt: 'MAD ATH — DJ set' },
    { src: 'images/IMG_1284.jpeg', alt: 'MAD ATH — κόσμος μέσα στο bar' },
    { src: 'images/IMG_1099.jpeg', alt: 'MAD ATH — cocktails στον πάγκο' },
    { src: 'images/IMG_1301.jpeg', alt: 'MAD ATH — έξω από το μαγαζί' },
    { src: 'images/IMG_2021.jpeg', alt: 'MAD ATH Street Bar — βιτρίνα' },
    { src: 'images/IMG_1096.jpeg', alt: 'MAD ATH — δίσκοι & spray decor' },
    { src: 'images/IMG_2020.jpeg', alt: 'MAD ATH Street Bar — πινακίδα' },
    { src: 'images/IMG_2183.jpeg', alt: 'MADATHLON — story' },
  ];

  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lbImg');
  const lbNow   = document.getElementById('lbNow');
  const lbTotal = document.getElementById('lbTotal');
  const lbClose = document.getElementById('lbClose');
  const lbPrev  = document.getElementById('lbPrev');
  const lbNext  = document.getElementById('lbNext');
  let current   = 0;

  lbTotal.textContent = images.length;

  function showImage(i){
    current = (i + images.length) % images.length; // loop
    lbImg.src = images[current].src;
    lbImg.alt = images[current].alt;
    lbNow.textContent = current + 1;
  }
  function openLB(i){
    showImage(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLB(){
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => openLB(parseInt(btn.dataset.i, 10)));
  });

  lbClose.addEventListener('click', closeLB);
  lbPrev.addEventListener('click', () => showImage(current - 1));
  lbNext.addEventListener('click', () => showImage(current + 1));

  // κλικ στο φόντο = κλείσιμο
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });

  // πληκτρολόγιο
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLB();
    if (e.key === 'ArrowLeft')   showImage(current - 1);
    if (e.key === 'ArrowRight')  showImage(current + 1);
  });

  // swipe σε κινητό
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showImage(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ---------- "Ανάβουν" οι στάσεις καθώς κατεβαίνεις ---------- */
  const stops = document.querySelectorAll('.stop');
  if ('IntersectionObserver' in window && stops.length) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.5 });
    stops.forEach(s => so.observe(s));
  }

});
