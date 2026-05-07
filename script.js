/* ====================================================
   script.js  —  For You, My Love 🌸
   ==================================================== */

/* ───────────────── NAVIGATION ───────────────── */
const navLinks     = document.querySelectorAll('.nav-link');
const cardBtns     = document.querySelectorAll('.card-btn, .home-card');
const pages        = document.querySelectorAll('.page');
const hamburger    = document.getElementById('hamburger');
const navLinksUl   = document.querySelector('.nav-links');

function showPage(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  const link = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (link) link.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  navLinksUl.classList.remove('open');
  if (pageId === 'game') stopGame();
}

navLinks.forEach(l => l.addEventListener('click', e => {
  e.preventDefault(); showPage(l.dataset.page);
}));
cardBtns.forEach(b => b.addEventListener('click', e => {
  e.stopPropagation();
  const pg = b.dataset.page;
  if (pg) showPage(pg);
}));
document.querySelectorAll('.home-card').forEach(c => c.addEventListener('click', () => {
  if (c.dataset.page) showPage(c.dataset.page);
}));
hamburger.addEventListener('click', () => navLinksUl.classList.toggle('open'));


/* ───────────────── FLOATING DECORATIONS ───────────────── */
const decoSymbols = ['🌸','🌺','🌼','🌻','🐱','🐾','☀️','🌊','🐚','💛','🌿','🦋'];
const decoContainer = document.getElementById('floatingDecor');

function spawnDeco() {
  const el   = document.createElement('span');
  el.className  = 'fdeco';
  el.textContent = decoSymbols[Math.floor(Math.random() * decoSymbols.length)];
  el.style.left    = Math.random() * 100 + 'vw';
  el.style.fontSize = (1.2 + Math.random() * 2) + 'rem';
  const dur = 8 + Math.random() * 14;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay   = (Math.random() * -dur) + 's';
  decoContainer.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 1000);
}
// Initial batch
for (let i = 0; i < 18; i++) setTimeout(() => spawnDeco(), i * 600);
setInterval(spawnDeco, 1800);


/* ───────────────── CAT MASCOT ───────────────── */
const cats = ['🐱','😸','😺','🐈','🐾','😻'];
let catIdx = 0;
document.getElementById('catMascot').addEventListener('click', function () {
  catIdx = (catIdx + 1) % cats.length;
  this.textContent = cats[catIdx];
});

const bgMusic = document.getElementById('bgMusic');
function tryPlayMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.35;
  const playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Autoplay blocked by browser; music will start on first interaction.
    });
  }
}
window.addEventListener('load', tryPlayMusic);
['click', 'touchstart', 'keydown'].forEach(evt => {
  document.addEventListener(evt, tryPlayMusic, { once: true });
});


/* ───────────────── LETTER / ENVELOPE ───────────────── */
const letterText = [
  `Hi baby I want to start this letter by saying how much I love you. You are the most wonderful person in the world and I am so grateful to have you in my life. Every moment with you is a treasure, and I cherish all the memories we've made together. 
  with that said, I also wanted to say how sorry I am for the short comings I have. I know most times I can be forgetful and insensitive, and I want you to know that I am working everyday for my self and for us s that I could 1 day show you a better version of myself 
  that will be more understandin, more caring, more loving, much understanding, more patient, I ask only for more time and patience as I work on myself, and though we have a lot of time, I'm glad that I get to go and experience this journey with you, and I hope that one day I can show you how much I have changed and how much I have improved both as a person and as a partner.`,

  `I decided to make this little website for you as a fun surprise, and to show you how much I care. I hope it brings a smile to your face and reminds you of all the love and joy we share. PS:I only took this template from AI and changed the whole content the design was not made by me but I stil hope you enjoy it.
  but I hope you like this little surprise, and I want you to know that I will always be here for you, through thick and thin, through all the ups and downs. You are my world, my my life, and my purpose. I love you more than words can express, and I can't wait to see what the future holds for us. so let's keep making beautiful memories together, and let's keep loving each other with all our hearts.
  know that these past few months with you have been some of the happiest of my life, and I am so excited for all the adventures and experiences we have yet to share. I love you more than anything in this world Chealsey Louise, and I can't wait to see what the future holds for us. Let's keep making beautiful memories together, and let's keep loving each other with all our hearts. 🌸`,

  `You are my favourite person, my sunshine, my home. Wherever we are, whatever we're doing — as long as I'm with you, everything is perfect. I hope that this letter I made for you as well shows and tells you how sorry I am for hurting you and making you cry, know that is pains me whenever you cry, I hope you accept my apology and forgive me, I know I have a lot of work to do on myself but I promise you that I will do it, and I will show you that I am changing for the better, and that I am doing this for us, because I love you and I want to be the best version of myself for you and for us.
  and this will also be my promise to you that I will always work on myself and on us, and that I will never stop trying to be better for you, because you deserve the best of me, and I want to give you the best of me. I love you more than anything in this world Chealsey Louise, and I can't wait to see what the future holds for us. Let's keep making beautiful memories together, and let's keep loving each other with all our hearts. 🌸`,
  `Thank you for being you. Thank you for every laugh, every hug, every quiet moment together. I love you more than all the bad days ahead of us, I love you more than all the misunderstandings we might have, I love you more than all the mistakes I will make, and I love you more than all the times I will hurt you. I know that I will hurt you sometimes, and that is something that breaks my heart, but I want you to know that I will always be sorry for it, and that I will always try to make it up to you, and that I will always work on myself to be better for you and for us. 
  You are my everything, and I love you more than anything in this world Chealsey Louise. 🌸`
];

const envelope      = document.getElementById('envelope');
const envelopeFlap  = document.getElementById('envelopeFlap');
const letterPaper   = document.getElementById('letterPaper');
const letterBody    = document.getElementById('letterBody');
const resetLetter   = document.getElementById('resetLetter');
const envelopeWrapper = document.getElementById('envelopeWrapper');
let letterOpen = false;

envelopeWrapper.addEventListener('click', () => {
  if (letterOpen) return;
  letterOpen = true;
  envelope.classList.add('open');

  setTimeout(() => {
    envelopeWrapper.style.display = 'none';
    letterBody.innerHTML = letterText.map(p => `<p>${p}</p>`).join('');
    letterPaper.style.display = 'block';
    resetLetter.style.display = 'inline-block';
  }, 700);
});

resetLetter.addEventListener('click', () => {
  letterOpen = false;
  envelope.classList.remove('open');
  letterPaper.style.display = 'none';
  resetLetter.style.display = 'none';
  envelopeWrapper.style.display = 'flex';
});


/* ───────────────── GALLERY ───────────────── */
const photoUpload = document.getElementById('photoUpload');
const galleryGrid = document.getElementById('galleryGrid');
const clearBtn    = document.getElementById('clearGallery');
const lightbox    = document.getElementById('lightbox');
const lbImg       = document.getElementById('lbImg');
const lbClose     = document.getElementById('lbClose');
const lbPrev      = document.getElementById('lbPrev');
const lbNext      = document.getElementById('lbNext');
const lbOverlay   = document.getElementById('lightboxOverlay');

let galleryImages = [
  { src: 'photo1.jpg', name: 'photo1.jpg' },
  { src: 'photo2.jpg', name: 'photo2.jpg' },
  { src: 'photo3.jpg', name: 'photo3.jpg' },
  { src: 'photo4.jpg', name: 'photo4.jpg' },
  { src: 'photo5.jpg', name: 'photo5.jpg' },
  { src: 'photo6.jpg', name: 'photo6.jpg' },
  { src: 'photo7.jpg', name: 'photo7.jpg' },
  { src: 'photo8.jpg', name: 'photo8.jpg' },
  { src: 'photo9.jpg', name: 'photo9.jpg' },
  { src: 'photo10.jpg', name: 'photo10.jpg' },
  { src: 'photo11.jpg', name: 'photo11.jpg' },
  { src: 'photo12.jpg', name: 'photo12.jpg' },
  { src: 'photo13.jpg', name: 'photo13.jpg' },
  { src: 'photo14.jpg', name: 'photo14.jpg' },
  { src: 'photo15.jpg', name: 'photo15.jpg' },
  { src: 'photo16.jpg', name: 'photo16.jpg' },
  { src: 'photo17.jpg', name: 'photo17.jpg' },
  { src: 'photo18.jpg', name: 'photo18.jpg' },
  { src: 'photo19.jpg', name: 'photo19.jpg' }
]; // { src, name }
let currentLbIdx  = 0;

function renderGallery() {
  galleryGrid.innerHTML = '';
  if (galleryImages.length === 0) {
    galleryGrid.innerHTML = `
      <div class="gallery-placeholder">
        <div class="placeholder-icon">🐾</div>
        <p>Upload your first photo<br/>to fill this with memories 🌸</p>
      </div>`;
    return;
  }
  galleryImages.forEach((img, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `
      <img src="${img.src}" alt="${img.name}" loading="lazy"/>
      <button class="gallery-item-del" data-idx="${idx}" title="Remove">✕</button>`;
    item.querySelector('img').addEventListener('click', () => openLightbox(idx));
    item.querySelector('.gallery-item-del').addEventListener('click', e => {
      e.stopPropagation();
      galleryImages.splice(idx, 1);
      renderGallery();
    });
    galleryGrid.appendChild(item);
  });
}

photoUpload.addEventListener('change', e => {
  const files = Array.from(e.target.files);
  let loaded = 0;
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = ev => {
      galleryImages.push({ src: ev.target.result, name: file.name });
      loaded++;
      if (loaded === files.length) renderGallery();
    };
    reader.readAsDataURL(file);
  });
  e.target.value = '';
});

clearBtn.addEventListener('click', () => {
  if (galleryImages.length === 0) return;
  if (confirm('Clear all photos? 🗑️')) { galleryImages = []; renderGallery(); }
});

function openLightbox(idx) {
  currentLbIdx = idx;
  lbImg.src = galleryImages[idx].src;
  lightbox.classList.add('open');
}
function closeLightbox() { lightbox.classList.remove('open'); lbImg.src = ''; }
lbClose.addEventListener('click', closeLightbox);
lbOverlay.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => {
  currentLbIdx = (currentLbIdx - 1 + galleryImages.length) % galleryImages.length;
  lbImg.src = galleryImages[currentLbIdx].src;
});
lbNext.addEventListener('click', () => {
  currentLbIdx = (currentLbIdx + 1) % galleryImages.length;
  lbImg.src = galleryImages[currentLbIdx].src;
});
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbPrev.click();
  if (e.key === 'ArrowRight') lbNext.click();
});

renderGallery();

/* ───────────────── GAME ───────────────── */
const gameBoard       = document.getElementById('gameBoard');
const gameStartScreen = document.getElementById('gameStartScreen');
const gameOverScreen  = document.getElementById('gameOverScreen');
const gameScoreEl     = document.getElementById('gameScore');
const gameLevelEl     = document.getElementById('gameLevel');
const gameLivesEl     = document.getElementById('gameLives');
const gameTimerEl     = document.getElementById('gameTimer');
const startBtn        = document.getElementById('startBtn');
const restartBtn      = document.getElementById('restartBtn');
const gameOverTitle   = document.getElementById('gameOverTitle');
const gameOverMsg     = document.getElementById('gameOverMsg');

let score = 0, lives = 3, level = 1, timeLeft = 60;
let gameActive = false;
let spawnTimeout = null, timerInterval = null;
let itemIdCounter = 0;

const ITEMS = [
  { emoji: '💛', pts: 1,  type: 'good',  freq: 60 },
  { emoji: '💖', pts: 3,  type: 'good',  freq: 20 },
  { emoji: '🌸', pts: 2,  type: 'good',  freq: 25 },
  { emoji: '🌺', pts: 2,  type: 'good',  freq: 20 },
  { emoji: '☀️', pts: 2,  type: 'good',  freq: 18 },
  { emoji: '🐱', pts: 5,  type: 'good',  freq: 8  },
  { emoji: '💣', pts: -1, type: 'bad',   freq: 22 },
];
const TOTAL_FREQ = ITEMS.reduce((s, i) => s + i.freq, 0);

function pickItem() {
  let r = Math.random() * TOTAL_FREQ;
  for (const item of ITEMS) { r -= item.freq; if (r <= 0) return item; }
  return ITEMS[0];
}

function updateHUD() {
  gameScoreEl.textContent  = score;
  gameLevelEl.textContent  = level;
  gameLivesEl.textContent  = '❤️'.repeat(Math.max(0, lives));
  gameTimerEl.textContent  = timeLeft;
}

function spawnItem() {
  if (!gameActive) return;
  const item  = pickItem();
  const id    = 'fi_' + (itemIdCounter++);
  const el    = document.createElement('div');
  el.className  = 'falling-item';
  el.id         = id;
  el.textContent = item.emoji;

  const boardW  = gameBoard.clientWidth;
  const size    = 44;
  const left    = Math.random() * (boardW - size);
  const dur     = Math.max(1.2, (3.5 - (level - 1) * 0.2)) + Math.random() * 0.8;

  el.style.left    = left + 'px';
  el.style.top     = '-60px';
  el.style.animationDuration = dur + 's';

  el.addEventListener('click', () => catchItem(el, item));

  gameBoard.appendChild(el);

  // Remove if not caught
  el.addEventListener('animationend', () => {
    if (!el.classList.contains('caught') && gameActive) {
      if (item.type === 'good') {
        lives = Math.max(0, lives - 1);
        updateHUD();
        shakeBoard();
        if (lives <= 0) endGame(false);
      }
      el.remove();
    }
  });
}

function catchItem(el, item) {
  if (el.classList.contains('caught') || !gameActive) return;
  el.classList.add('caught');

  // Score popup
  const popup = document.createElement('div');
  popup.className = 'score-popup';
  popup.textContent = item.pts > 0 ? `+${item.pts}` : item.pts;
  popup.style.left = el.style.left;
  popup.style.top  = el.offsetTop + 'px';
  popup.style.color = item.pts > 0 ? '#e87ea1' : '#cc4444';
  gameBoard.appendChild(popup);
  setTimeout(() => popup.remove(), 700);

  if (item.type === 'bad') {
    lives = Math.max(0, lives - 1);
    shakeBoard();
    if (lives <= 0) { el.remove(); endGame(false); return; }
  } else {
    score += item.pts;
    // Level up every 20 points
    const newLevel = Math.floor(score / 20) + 1;
    if (newLevel > level) { level = newLevel; levelUpFlash(); }
  }
  updateHUD();
  setTimeout(() => el.remove(), 400);
}

function shakeBoard() {
  gameBoard.style.animation = 'none';
  gameBoard.offsetHeight; // reflow
  gameBoard.style.animation = 'shakeBoard 0.4s';
}

// Add shake keyframe dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes shakeBoard {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-6px); }
    80%      { transform: translateX(6px); }
  }
`;
document.head.appendChild(styleSheet);

function levelUpFlash() {
  const msg = document.createElement('div');
  msg.style.cssText = `
    position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
    font-family:'Dancing Script',cursive;font-size:2.5rem;color:#e87ea1;
    text-shadow:0 2px 12px rgba(232,126,161,0.5);
    pointer-events:none;z-index:20;
    animation:popUp 1s forwards;
  `;
  msg.textContent = `Level ${level}! 🌸`;
  gameBoard.appendChild(msg);
  setTimeout(() => msg.remove(), 1000);
}

function getSpawnDelay() { return Math.max(400, 1100 - (level - 1) * 60); }

function startGame() {
  score = 0; lives = 3; level = 1; timeLeft = 60;
  gameActive = true;
  itemIdCounter = 0;
  updateHUD();
  gameStartScreen.style.display = 'none';
  gameOverScreen.style.display  = 'none';
  // Remove leftover items
  document.querySelectorAll('.falling-item').forEach(e => e.remove());
  clearTimeout(spawnTimeout);

  function scheduleSpawn() {
    if (!gameActive) return;
    spawnItem();
    spawnTimeout = setTimeout(scheduleSpawn, getSpawnDelay());
  }

  scheduleSpawn();
  timerInterval = setInterval(() => {
    if (!gameActive) return;
    timeLeft--;
    gameTimerEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame(true);
  }, 1000);
}

function stopGame() {
  gameActive = false;
  clearTimeout(spawnTimeout);
  clearInterval(timerInterval);
  document.querySelectorAll('.falling-item').forEach(e => e.remove());
}

function endGame(timeUp) {
  stopGame();
  gameOverScreen.style.display = 'flex';
  if (timeUp) {
    gameOverTitle.textContent = 'Time\'s Up! 🌸';
    if      (score >= 80) gameOverMsg.textContent = `Amazing! You scored ${score} points! You're a total star! ⭐`;
    else if (score >= 40) gameOverMsg.textContent = `Great job! ${score} points! Playing together would be even sweeter! 💛`;
    else                  gameOverMsg.textContent = `You got ${score} points! Try again — I believe in you! 🐱`;
  } else {
    gameOverTitle.textContent = 'Out of Lives! 💔';
    gameOverMsg.textContent   = `You scored ${score} points. You're still my favourite player! 🌺`;
  }
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
