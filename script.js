const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];

/* ---------- Floating hearts, flowers, sparkles, butterflies ---------- */
for (let i = 0; i < 18; i++) {
  const el = document.createElement('span');
  el.className = 'float';
  el.textContent = pick(['💗', '🌸', '✨', '🦋', '🌷', '🤍']);
  el.style.cssText = `left:${rand(0, 95)}%;font-size:${rand(14, 28)}px;animation-duration:${rand(11, 22)}s;animation-delay:-${rand(0, 20)}s`;
  $('#sky').append(el);
}

/* ---------- Typing letter ---------- */
const message = `First of all... I'm sorry, Kuchupuchu. ❤️

Sometimes I may act childish, sometimes I may not understand things properly, and sometimes I might unintentionally make you uncomfortable.

I know you have responsibilities, your own space and so many things to manage. I never want my presence or affection to become a burden for you.

I am learning to understand boundaries, respect your time and express my care in a better way.

You always show me care, kindness and affection. But sometimes I feel I haven't given that same care back properly.

I'm sorry for those little mistakes. I never want you to feel that your kindness is taken for granted.`;
const letters = Array.from(message); // keeps emojis whole
let typedCount = 0, timer;
function type() {
  $('#typed').textContent = letters.slice(0, ++typedCount).join('');
  if (typedCount < letters.length) timer = setTimeout(type, 32);
}
function finishTyping() {
  clearTimeout(timer);
  typedCount = letters.length;
  $('#typed').textContent = message;
}
$('#typed').addEventListener('click', finishTyping);

/* ---------- Open the little world ---------- */
$('#open').addEventListener('click', () => {
  $('#open').disabled = true;
  $('.envelope').classList.add('opened');
  setTimeout(() => $('#intro').classList.add('leaving'), 1500);
  setTimeout(() => {
    $('#intro').hidden = true;
    $('#world').hidden = false;
    scrollTo(0, 0);
    calm ? finishTyping() : type();
  }, 2300);
});

/* ---------- Reveal on scroll ---------- */
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('seen');
}), { threshold: 0.35 });
document.querySelectorAll('.reveal').forEach(s => watcher.observe(s));

/* ---------- Note cards ---------- */
document.querySelectorAll('.card button').forEach(btn => btn.addEventListener('click', () => {
  const open = btn.parentElement.classList.toggle('show');
  btn.setAttribute('aria-expanded', open);
}));

/* ---------- Final surprise with petals ---------- */
$('#last').addEventListener('click', () => {
  $('#final').hidden = false;
  $('#last').hidden = true;
  $('.gift span').textContent = '💝';
  $('#final').scrollIntoView({ block: 'start' });
  shower(70);
});

function shower(amount) {
  if (calm) return;
  for (let i = 0; i < amount; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = pick(['🌸', '🌷', '💗', '✨']);
    p.style.cssText = `left:${rand(0, 98)}%;animation-duration:${rand(3, 6)}s;animation-delay:${rand(0, 2)}s`;
    p.addEventListener('animationend', () => p.remove());
    document.body.append(p);
  }
}

/* ---------- Six tiny gifts ---------- */
const opened = new Set();
document.querySelectorAll('.box').forEach(box => box.addEventListener('click', () => {
  opened.add(box);
  const photo = new Image();
  photo.src = box.dataset.photo;
  photo.alt = 'Our photo';
  const badge = document.createElement('span');
  badge.textContent = box.dataset.icon;
  box.replaceChildren(photo, badge);
  box.classList.add('unwrapped');
  box.setAttribute('aria-label', box.dataset.text);
  $('#giftnote').textContent = box.dataset.text;
  $('#count').textContent = `${opened.size} of 6 opened` + (opened.size === 6 ? '. All yours! 🥳' : '');
  shower(12);
}));

/* ---------- Thank-you jar ---------- */
const notes = ['Thank you for your kindness 🌸', 'Thank you for being patient with me 🤍', 'Thank you for listening, even to my silly talks 🙈',
  'Thank you for the care you show 💗', 'Thank you for making college feel warmer ☀️', 'Thank you for the little smiles 😊',
  'Thank you for being gentle with my mistakes 🌷', 'Thank you for just being you ✨'];
let noteIndex = 0;
$('#jar').addEventListener('click', () => {
  $('#thanks').textContent = notes[noteIndex++ % notes.length];
});

/* ---------- Bouquet ---------- */
const flowers = ['🌷', '🌸', '🌼', '🌻', '🌹', '🪻', '🌺'];
let bloomed = 0;
$('#bloom').addEventListener('click', () => {
  $('#bouquet').textContent = flowers.slice(0, ++bloomed).join('') + '🎀';
  if (bloomed === flowers.length) {
    $('#bloom').textContent = 'Your bouquet is ready, Kuchupuchu 💐';
    $('#bloom').disabled = true;
    shower(30);
  }
});

/* ---------- Our song ---------- */
const song = new Audio('song.mp3');
song.loop = true;
song.preload = 'none';
song.volume = 0.6; // iPhones ignore this and use the phone volume

function showMusicState() {
  $('#music').textContent = song.paused ? '♫ Play music' : '❚❚ Pause music';
  $('#music').setAttribute('aria-pressed', !song.paused);
}
song.addEventListener('play', showMusicState);
song.addEventListener('pause', showMusicState);
const playSong = () => song.play().catch(showMusicState);
$('#open').addEventListener('click', playSong);
$('#music').addEventListener('click', () => song.paused ? playSong() : song.pause());

/* ---------- Luv meter ---------- */
let luv = 0;
$('#luvbtn').addEventListener('click', () => {
  luv = Math.min(luv + 10, 100);
  $('#luv').textContent = `${luv}% luv`;
  $('#luvbar').value = luv;
  if (luv === 100) {
    $('#luvbtn').textContent = '100% luv 🥹';
    $('#luvbtn').disabled = true;
    shower(30);
  }
});
