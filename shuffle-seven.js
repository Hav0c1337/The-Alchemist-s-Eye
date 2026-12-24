/* The Alchemist's Eye: seven-card shuffle visual; three-card reading remains unchanged. */
(() => {
  const drawButton = document.getElementById('draw');
  const stage = document.getElementById('shuffle');
  if (!drawButton || !stage) return;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  let running = false;
  function makeSeven() {
    stage.replaceChildren();
    stage.className = 'shuffle-seven';
    stage.setAttribute('aria-label', 'Seven tarot card backs shuffling');
    const tray = document.createElement('div');
    tray.className = 'shuffle-seven-tray';
    for (let i = 0; i < 7; i++) {
      const card = document.createElement('img');
      card.src = 'images/cards/Card Back.png';
      card.alt = i === 0 ? 'Tarot card back' : '';
      card.decoding = 'async';
      card.className = 'shuffle-seven-card';
      card.style.setProperty('--i', String(i));card.style.setProperty('--spread',((i-3)*18)+'px');card.style.setProperty('--reverse-spread',((3-i)*18)+'px');card.style.setProperty('--small-spread',((i-3)*8)+'px');card.style.setProperty('--angle',((i-3)*3)+'deg');card.style.setProperty('--reverse-angle',((3-i)*3)+'deg');card.style.setProperty('--reduced-spread',((i-3)*10)+'px');card.style.setProperty('--reduced-angle',((i-3)*2)+'deg');
      card.style.zIndex = String(i + 1);
      tray.appendChild(card);
    }
    stage.appendChild(tray);
    const caption = document.createElement('p');
    caption.textContent = 'Shuffling the Cards';
    stage.appendChild(caption);
  }
  drawButton.addEventListener('click', async event => {
    event.stopImmediatePropagation();
    if (running) return;
    if (typeof deck === 'undefined' || deck.length !== 78) {
      document.getElementById('status').textContent = 'The deck is not ready.';
      return;
    }
    const birth = document.getElementById('birth')?.value || '';
    if (birth && birth > new Date().toISOString().slice(0,10)) {
      document.getElementById('status').textContent = 'Please enter a past birthdate.';
      return;
    }
    running = true;
    drawButton.disabled = true;
    makeSeven();
    stage.hidden = false;
    document.getElementById('status').textContent = 'Shuffling the cards...';
    try {
      await delay(reduced() ? 150 : 3000);
      const pool = [...deck], reading = [];
      for (let i = 0; i < 3; i++) {
        reading.push({card: pool.splice(random(pool.length), 1)[0], reversed: random(2) === 0});
      }
      const context = {birth, question: document.getElementById('question')?.value.trim() || ''};
      sessionStorage.setItem(KEY, JSON.stringify({r: reading, context}));
      stage.hidden = true;
      show(reading, context);
      document.getElementById('status').textContent = 'Your reading is ready.';
    } catch (err) {
      stage.hidden = true;
      document.getElementById('status').textContent = 'The reading could not be completed. Please try again.';
      console.error(err);
    } finally {
      running = false;
      drawButton.disabled = false;
    }
  }, true);
})();
