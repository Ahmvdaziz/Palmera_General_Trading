// ── THEME TOGGLE ──
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');
let isDark = false;

function applyTheme(dark) {
  isDark = dark;
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  sunIcon.style.display = dark ? 'block' : 'none';
  moonIcon.style.display = dark ? 'none' : 'block';
  localStorage.setItem('pgt-theme', dark ? 'dark' : 'light');
}

// Load saved theme
const saved = localStorage.getItem('pgt-theme');
if (saved === 'dark') applyTheme(true);

themeToggle.addEventListener('click', () => applyTheme(!isDark));

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ── MOBILE NAV ──
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
let navOpen = false;
hamburger.addEventListener('click', () => {
  navOpen = !navOpen;
  mobileNav.style.display = 'flex';
  requestAnimationFrame(() => mobileNav.classList.toggle('open', navOpen));
  hamburger.querySelectorAll('span')[1].style.opacity = navOpen ? '0' : '1';
  hamburger.querySelectorAll('span')[0].style.transform = navOpen ? 'rotate(45deg) translate(5px,5px)' : '';
  hamburger.querySelectorAll('span')[2].style.transform = navOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
function closeMobile() {
  navOpen = false;
  mobileNav.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}

// ── HERO SLIDER ──
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let sliderInterval;

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}
function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }
function startAuto() { sliderInterval = setInterval(nextSlide, 5500); }
function resetAuto() { clearInterval(sliderInterval); startAuto(); }

document.getElementById('sliderNext').addEventListener('click', () => { nextSlide(); resetAuto(); });
document.getElementById('sliderPrev').addEventListener('click', () => { prevSlide(); resetAuto(); });
dots.forEach(dot => {
  dot.addEventListener('click', () => { goToSlide(+dot.dataset.idx); resetAuto(); });
});

// Touch swipe
let touchStart = 0;
document.getElementById('hero').addEventListener('touchstart', e => touchStart = e.touches[0].clientX, {passive:true});
document.getElementById('hero').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStart;
  if (Math.abs(dx) > 50) { dx < 0 ? nextSlide() : prevSlide(); resetAuto(); }
}, {passive:true});
startAuto();

// ── CATEGORY TABS ──
const catTabs = document.querySelectorAll('.cat-tab');
const catPanels = document.querySelectorAll('.cat-panel');
catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    catTabs.forEach(t => t.classList.remove('active'));
    catPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.cat).classList.add('active');
    document.getElementById('materials').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObs.observe(el));

// ── SCROLL TO TOP ──
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── FORMS ──
function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  setTimeout(() => t.classList.remove('show'), 3500);
}
function handleForm(e, type) {
  e.preventDefault();
  showToast(type === 'quote' ? '✅ Quote request sent! We\'ll contact you shortly.' : '✅ Message sent! We\'ll get back to you soon.', 'success');
  e.target.reset();
}

// ── MATERIALS OVERLAY ──
function openMatOverlay(e) {
  e.preventDefault();
  document.getElementById('matOverlayBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMatOverlay(e) {
  if (e.target === document.getElementById('matOverlayBackdrop')) {
    document.getElementById('matOverlayBackdrop').classList.remove('open');
    document.body.style.overflow = '';
  }
}
function closeMatOverlayBtn() {
  document.getElementById('matOverlayBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}
function goToMat(cat) {
  closeMatOverlayBtn();
  // Switch tab
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.cat-panel').forEach(p => p.classList.remove('active'));
  const tab = document.querySelector('.cat-tab[data-cat="' + cat + '"]');
  const panel = document.getElementById('panel-' + cat);
  if (tab) tab.classList.add('active');
  if (panel) panel.classList.add('active');
  setTimeout(() => {
    document.getElementById('materials').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}
// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMatOverlayBtn();
    closeCatalogModal();
    closeQuoteModal();
  }
});

// ── CATALOG MODAL ──
function openCatalogModal(e) {
  if (e) e.preventDefault();
  document.getElementById('catalogModalBd').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCatalogModal() {
  document.getElementById('catalogModalBd').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('catalogModalBd').addEventListener('click', e => {
  if (e.target === document.getElementById('catalogModalBd')) closeCatalogModal();
});

// ── QUOTE MODAL ──
function openQuoteModal(e) {
  if (e) e.preventDefault();
  document.getElementById('quoteModalBd').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeQuoteModal() {
  document.getElementById('quoteModalBd').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('quoteModalBd').addEventListener('click', e => {
  if (e.target === document.getElementById('quoteModalBd')) closeQuoteModal();
});
function handleQuoteModal(e) {
  e.preventDefault();
  closeQuoteModal();
  showToast('✅ Quote request sent! We\'ll contact you shortly.', 'success');
  e.target.reset();
}

// Wire up all "Request Quote" CTAs to open modal
document.querySelectorAll('a[href="#quote"], button[onclick*="quote"]').forEach(el => {
  el.addEventListener('click', openQuoteModal);
});

// ── ACTIVE NAV LINKS ──
const navLinks2 = document.querySelectorAll('.nav-menu a');
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks2.forEach(l => { l.style.color = ''; });
      const match = document.querySelector('.nav-menu a[href="#' + e.target.id + '"]');
      if (match) match.style.color = 'var(--red)';
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('section[id]').forEach(s => sectionObs.observe(s));
