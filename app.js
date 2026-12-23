const DECK = [
  {
    name: "The Fool",
    arcana: "Major Arcana",
    suit: null,
    upright: "a fresh leap, curiosity, and trusting unmapped terrain",
    reversed: "hesitation, scattered energy, or skipping needed groundwork",
  },
  {
    name: "The Magician",
    arcana: "Major Arcana",
    suit: null,
    upright: "focused agency, resourcefulness, and turning intent into craft",
    reversed: "untapped potential, self-doubt, or over-engineering",
  },
  {
    name: "The High Priestess",
    arcana: "Major Arcana",
    suit: null,
    upright: "quiet intuition, patience, and noticing what is unspoken",
    reversed: "ignoring inner signals or crowding out stillness",
  },
  {
    name: "Temperance",
    arcana: "Major Arcana",
    suit: null,
    upright: "finding the middle ground, steady healing, and calm adaptability",
    reversed: "impatience, extremes, or forcing a pace that isn't ready",
  },
  {
    name: "The Tower",
    arcana: "Major Arcana",
    suit: null,
    upright: "sudden clarity, clearing false structures, and honest reset",
    reversed: "resisting a necessary shift or bracing for impact",
  },
  {
    name: "The Star",
    arcana: "Major Arcana",
    suit: null,
    upright: "renewed hope, quiet guidance, and long-horizon perspective",
    reversed: "dimmed confidence or comparing your timeline to others",
  },
  {
    name: "Ten of Wands",
    arcana: "Minor Arcana",
    suit: "Wands",
    upright: "carrying heavy obligations and nearing the end of a long push",
    reversed: "putting down responsibilities that aren't yours and asking for support",
  },
  {
    name: "Queen of Cups",
    arcana: "Minor Arcana",
    suit: "Cups",
    upright: "emotional attunement, boundaries with warmth, and deep listening",
    reversed: "absorbing others' moods or neglecting your own vessel",
  },
  {
    name: "Ace of Swords",
    arcana: "Minor Arcana",
    suit: "Swords",
    upright: "decisive truth, cutting through noise, and a clear naming of facts",
    reversed: "mental fog, harsh self-talk, or arguing the wrong point",
  },
  {
    name: "Five of Swords",
    arcana: "Minor Arcana",
    suit: "Swords",
    upright: "friction, ego tests, and choosing discernment over winning",
    reversed: "repairing fallout, stepping back from a feud, or releasing pride",
  },
  {
    name: "Four of Pentacles",
    arcana: "Minor Arcana",
    suit: "Pentacles",
    upright: "protecting reserves, stability, and guarding what matters",
    reversed: "loosening a grip, sharing, or rethinking security",
  },
  {
    name: "Eight of Pentacles",
    arcana: "Minor Arcana",
    suit: "Pentacles",
    upright: "deliberate practice, skill-building, and quiet consistency",
    reversed: "burnout from repetition or chasing polish over purpose",
  },
];

const POSITIONS = [
  { num: "01", label: "The past", caption: "What brought you here" },
  { num: "02", label: "The present", caption: "What asks for attention" },
  { num: "03", label: "The future", caption: "A direction to consider" },
];

const SUIT_ELEMENT = {
  Wands: "fire (creative drive, courage, and momentum)",
  Cups: "water (emotion, relationship, and intuition)",
  Swords: "air (thought, language, and discernment)",
  Pentacles: "earth (craft, embodiment, and material reality)",
};

const STORAGE_KEY = "alchemists_eye_last_reading";

function randomDraw(count) {
  const pool = [...DECK];
  const drawn = [];
  for (let i = 0; i < count && pool.length > 0; i += 1) {
    const idx = Math.floor(Math.random() * pool.length);
    const [card] = pool.splice(idx, 1);
    const reversed = Math.random() < 0.4;
    drawn.push({ ...card, reversed });
  }
  return drawn;
}

function formatBirthdayTouch(birthdayStr) {
  if (!birthdayStr) return "";
  const [year, month, day] = birthdayStr.split("-").map(Number);
  if (!month || !day) return "";
  const date = new Date(Date.UTC(year || 2000, month - 1, day));
  const label = date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return `Born on ${label}, `;
}

function buildDynamicInsight({ question, intention, birthday, cards }) {
  const [past, present, future] = cards;
  const cleanQuestion = question.trim();
  const birthPrefix = formatBirthdayTouch(birthday);

  const describeCard = (c) =>
    `${c.name}${c.reversed ? " (reversed)" : ""} — ${c.reversed ? c.reversed : c.upright}`;

  const pastElement = past.suit
    ? ` Its ${past.suit} element speaks through ${SUIT_ELEMENT[past.suit]}.`
    : " As a Major Arcana card, it points to a broader life lesson.";

  const p1 = `${birthPrefix}regarding “${cleanQuestion},” the opening position holds ${describeCard(past)}.${pastElement}`;

  const p2 = `Right now, ${describeCard(present)} asks for your clearest response, while ${describeCard(future)} sketches a direction to test rather than a fixed fate.`;

  const majorCount = cards.filter((c) => c.arcana === "Major Arcana").length;
  const reversedCount = cards.filter((c) => c.reversed).length;
  const p3 =
    majorCount >= 2
      ? `Multiple Major Arcana cards suggest a structural chapter rather than a quick fix.`
      : reversedCount >= 2
        ? `Several reversed cards point inward: revise your assumptions before adding new commitments.`
        : `The balance of upright and reversed energy favors steady, observable action over grand declarations.`;

  const intentionLine = intention.trim()
    ? ` Your stated intention—“${intention.trim()}”—works best as a filter for what you decline this week.`
    : ` Naming one small boundary or next step will anchor this spread more than waiting for certainty.`;

  return [p1, p2, p3 + intentionLine];
}

function renderSpread(cards) {
  const grid = document.getElementById("spread-grid");
  grid.innerHTML = "";

  cards.forEach((card, i) => {
    const pos = POSITIONS[i];
    const orientationText = card.reversed ? "Reversed" : "Upright";
    const article = document.createElement("article");
    article.className = "spread-slot";

    const img = document.createElement("img");
    img.className = `reading-card-image${card.reversed ? " is-reversed" : ""}`;
    img.src = `./assets/cards/${encodeURIComponent(card.name)}.png`;
    img.alt = `${card.name}, ${orientationText.toLowerCase()}`;
    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = `card-fallback${card.reversed ? " is-reversed" : ""}`;
      fallback.innerHTML = `<span>${card.arcana}</span><strong>${card.name}</strong><em>${orientationText}</em>`;
      img.replaceWith(fallback);
    });

    article.innerHTML = `
      <p class="orientation-label${card.reversed ? " is-reversed" : ""}">${orientationText}</p>
      <p class="position-label">${pos.num} · ${pos.label}</p>
      <p class="position-caption">${pos.caption}</p>
      <h3 class="reading-card-name">${card.name}${card.reversed ? " · Reversed" : ""}</h3>
    `;
    article.prepend(img);
    grid.appendChild(article);
  });
}

function renderInsight(paragraphs) {
  const container = document.getElementById("interpretation-text");
  container.innerHTML = paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("");
  document.getElementById("reading-actions").hidden = false;
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function init() {
  const form = document.getElementById("reading-form");
  const dateEl = document.getElementById("reading-date");
  const reminderEl = document.getElementById("deck-reminder");

  dateEl.textContent = new Date().toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const birthday = document.getElementById("birthday").value;
    const question = document.getElementById("question").value;
    const intention = document.getElementById("intention").value;

    const cards = randomDraw(3);
    const paragraphs = buildDynamicInsight({ question, intention, birthday, cards });
    const readingDate = new Date().toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    dateEl.textContent = readingDate;
    renderSpread(cards);
    renderInsight(paragraphs);
    reminderEl.textContent = "Drawn fresh for this question.";

    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ birthday, question, intention, cards, paragraphs, readingDate })
      );
    } catch {
      // Ignore storage restrictions
    }
  });
}

init();
