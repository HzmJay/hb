/* ============================================================
   A JOURNEY FOR TWO — shared logic
   ============================================================ */

const STORAGE_KEY_GAME = "journey_game_won";
const UNLOCK_DATE = new Date("2026-07-05T00:00:00"); // local device time

/* ---------- access gating helpers ---------- */

function hasWonGame() {
  return localStorage.getItem(STORAGE_KEY_GAME) === "true";
}

function markGameWon() {
  localStorage.setItem(STORAGE_KEY_GAME, "true");
}

// Call at top of protected pages (day1 / day2 / countdown / final).
// Redirects home if she hasn't unlocked the game yet.
function requireGameWon(redirectTo = "index.html") {
  if (!hasWonGame()) {
    window.location.href = redirectTo;
  }
}

function isUnlockDatePassed() {
  return new Date() >= UNLOCK_DATE;
}

/* ============================================================
   MEMORY MATCH GAME
   ============================================================ */

function initMemoryGame(opts) {
  const {
    boardEl,
    movesEl,
    winBannerEl,
    continueBtn,
    icons, // array of emoji/strings, one per pair
  } = opts;

  let deck = [...icons, ...icons]
    .map((val, i) => ({ id: i, val }))
    .sort(() => Math.random() - 0.5);

  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let lock = false;

  function render() {
    boardEl.innerHTML = "";
    deck.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "card";
      card.dataset.idx = idx;
      card.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-front">?</div>
          <div class="card-face card-back">${item.val}</div>
        </div>`;
      card.addEventListener("click", () => onCardClick(idx, card));
      boardEl.appendChild(card);
    });
  }

  function onCardClick(idx, cardEl) {
    if (lock) return;
    if (cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) return;
    if (flipped.length === 2) return;

    cardEl.classList.add("flipped");
    flipped.push({ idx, cardEl });

    if (flipped.length === 2) {
      moves++;
      if (movesEl) movesEl.textContent = moves;
      const [a, b] = flipped;
      if (deck[a.idx].val === deck[b.idx].val) {
        a.cardEl.classList.add("matched");
        b.cardEl.classList.add("matched");
        flipped = [];
        matchedCount += 2;
        if (matchedCount === deck.length) {
          setTimeout(onWin, 400);
        }
      } else {
        lock = true;
        setTimeout(() => {
          a.cardEl.classList.remove("flipped");
          b.cardEl.classList.remove("flipped");
          flipped = [];
          lock = false;
        }, 800);
      }
    }
  }

  function onWin() {
    markGameWon();
    if (winBannerEl) winBannerEl.classList.add("show");
    if (continueBtn) {
      continueBtn.classList.remove("is-disabled");
      continueBtn.removeAttribute("disabled");
    }
  }

  render();
}

/* ============================================================
   SPLIT-FLAP COUNTDOWN
   ============================================================ */

function initCountdown(opts) {
  const { daysEl, hoursEl, minsEl, secsEl, onUnlock, unlockedEl, lockedNoteEl, ctaEl } = opts;
  let fired = false;

  function tick() {
    const now = new Date();
    const diff = UNLOCK_DATE - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (!fired) {
        fired = true;
        if (lockedNoteEl) lockedNoteEl.style.display = "none";
        if (unlockedEl) unlockedEl.classList.add("show");
        if (ctaEl) {
          ctaEl.classList.remove("is-disabled");
          ctaEl.removeAttribute("disabled");
        }
        if (typeof onUnlock === "function") onUnlock();
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  tick();
  return setInterval(tick, 1000);
}
