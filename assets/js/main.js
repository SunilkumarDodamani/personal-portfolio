// ===== Utilities =====
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

// ===== Theme handling with localStorage =====
(function themeInit() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.classList.add('dark');
})();

const themeBtn = $('#themeToggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });
}

// ===== Footer year + live clock =====
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const clockEl = $('#clock');
if (clockEl) {
  const tick = () => {
    const d = new Date();
    const pad = n => n.toString().padStart(2,'0');
    clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick();
  setInterval(tick, 1000);
}

// ===== Home: dynamic greeting =====
const greetingEl = $('#greeting');
if (greetingEl) {
  const h = new Date().getHours();
  const msg = h < 12 ? 'Good Morning 🌞' : h < 18 ? 'Good Afternoon 👋' : 'Good Evening 🌙';
  greetingEl.innerText = msg;
}

// ===== Slider =====
const sliderImg = $('#sliderImg');
if (sliderImg) {
  const slides = ['assets/img/slide1.svg','assets/img/slide2.jpg','assets/img/slide3.jpg'];
  let i = 0;
  const show = idx => { sliderImg.src = slides[idx]; sliderImg.alt = `Slide ${idx+1}`; };
  $('#prevBtn')?.addEventListener('click', () => { i = (i - 1 + slides.length) % slides.length; show(i); });
  $('#nextBtn')?.addEventListener('click', () => { i = (i + 1) % slides.length; show(i); });
}

// ===== FAQ (collapsible) =====
$$('.faq-item').forEach(item => {
  const q = $('.faq-q', item);
  const a = $('.faq-a', item);
  if (!q || !a) return;
  q.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

// ===== About: skill bars animate when visible =====
const skills = $$('.skill');
if (skills.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const pct = parseInt(el.getAttribute('data-skill'), 10) || 0;
        const fill = $('.fill', el);
        const percentText = $('.percent', el);
        let cur = 0;
        const step = () => {
          cur = Math.min(cur + 2, pct);
          if (fill) fill.style.width = cur + '%';
          if (percentText) percentText.textContent = cur + '%';
          if (cur < pct) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  skills.forEach(s => io.observe(s));
}

// ===== Contact: validation + interactions =====
const form = $('#contactForm');
if (form) {
  const errorsEl = $('#formErrors');
  const successEl = $('#successMsg');
  const showError = msg => { if (errorsEl) errorsEl.innerHTML = msg; };
  const clearError = () => { if (errorsEl) errorsEl.innerHTML = ''; };

  form.addEventListener('submit', e => {
    e.preventDefault(); // prevent page reload
    clearError();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const phone = $('#phone').value.trim();
    const msg = $('#message').value.trim();
    const pwd = $('#password').value;

    const errs = [];
    if (!name) errs.push('Name is required.');
    if (!email || !email.includes('@')) errs.push('Enter a valid email that contains "@".');
    if (phone && !/^\d{7,15}$/.test(phone)) errs.push('Phone must be digits only (7-15).');
    if (!msg || msg.length < 10) errs.push('Message must be at least 10 characters.');
    if (!pwd || pwd.length < 6) errs.push('Password must be at least 6 characters.');

    if (errs.length) {
      showError('<ul><li>' + errs.join('</li><li>') + '</li></ul>');
      successEl?.setAttribute('hidden', 'true');
      return;
    }
    // Simulate success
    successEl?.removeAttribute('hidden');
    form.reset();
  });

  // Show/Hide password
  const togglePwd = $('#togglePwd');
  const pwdInput = $('#password');
  togglePwd?.addEventListener('click', () => {
    if (!pwdInput) return;
    pwdInput.type = pwdInput.type === 'password' ? 'text' : 'password';
  });

  // Practice: change background color
  $('#changeBg')?.addEventListener('click', () => {
    // Toggle a class that changes a CSS variable
    const isAlt = document.body.classList.toggle('alt-bg');
    document.documentElement.style.setProperty('--accent', isAlt ? '#f59e0b' : '#22c55e');
  });

  // Practice: counter
  let count = 0;
  const countEl = $('#count');
  $('#plus')?.addEventListener('click', () => { count++; if (countEl) countEl.textContent = count; });
  $('#minus')?.addEventListener('click', () => { count = Math.max(0, count - 1); if (countEl) countEl.textContent = count; });
}
