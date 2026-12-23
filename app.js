const CARD_BASE = "./The-Alchemist-s-Eye/cards/";
const STORAGE_KEY = "alchemists_eye_last_reading";

const DECK = [
  {
    name: "The Fool",
    arcana: "Major Arcana",
    suit: null,
    upright: "a fresh leap, curiosity, and trusting unmapped terrain",
    reversed: "hesitation, scattered energy, or skipping needed groundwork",
    uprightDetail: "The Fool invites you to begin before you have every guarantee. It favors curiosity, light packing, and learning through direct experience rather than endless rehearsal.",
    reversedDetail: "Reversed, The Fool flags either paralysis from overthinking or jumping in without checking basic footing. Pause to name one concrete safeguard, then move.",
    reflectionPrompt: "What small step could you take this week even without full certainty?"
  },
  {
    name: "The Magician",
    arcana: "Major Arcana",
    suit: null,
    upright: "focused agency, resourcefulness, and turning intent into craft",
    reversed: "untapped potential, self-doubt, or over-engineering",
    uprightDetail: "The Magician reminds you that the tools are already on the table. Results come from channeling scattered energy into one deliberate project.",
    reversedDetail: "Reversed, energy may be leaking into planning instead of execution, or self-doubt may be underestimating what you already know how to do.",
    reflectionPrompt: "Which resource or skill you already have is being underused right now?"
  },
  {
    name: "The High Priestess",
    arcana: "Major Arcana",
    suit: null,
    upright: "quiet intuition, patience, and noticing what is unspoken",
    reversed: "ignoring inner signals or crowding out stillness",
    uprightDetail: "The High Priestess asks you to listen beneath the obvious narrative. Not every answer arrives through pushing; some surface when you create quiet space.",
    reversedDetail: "Reversed, noise and urgency may be drowning out what you already sense. Step back from outside opinions long enough to hear your own baseline.",
    reflectionPrompt: "Where are you forcing an answer that needs a little more quiet observation?"
  },
  {
    name: "Temperance",
    arcana: "Major Arcana",
    suit: null,
    upright: "finding the middle ground, steady healing, combining different ideas or skills, calm adaptability",
    reversed: "impatience, extremes, or forcing a pace that isn't ready",
    uprightDetail: "Temperance is the card of patient blending—combining opposing needs, pacing your energy, and letting steady adjustments compound over time.",
    reversedDetail: "Reversed, things may be swinging between all-or-nothing extremes. Look for the sustainable middle pace you can actually keep next week.",
    reflectionPrompt: "What two competing priorities need blending rather than choosing one over the other?"
  },
  {
    name: "The Tower",
    arcana: "Major Arcana",
    suit: null,
    upright: "sudden clarity, clearing false structures, and honest reset",
    reversed: "resisting a necessary shift or bracing for impact",
    uprightDetail: "The Tower strips away fragile assumptions so you can rebuild on solid ground. Though abrupt, its core gift is honesty.",
    reversedDetail: "Reversed, you may already feel a crack in an old routine and are trying to patch it instead of addressing the root issue.",
    reflectionPrompt: "What outdated expectation or structure is ready to be let go cleanly?"
  },
  {
    name: "The Star",
    arcana: "Major Arcana",
    suit: null,
    upright: "renewed hope, quiet guidance, and long-horizon perspective",
    reversed: "dimmed confidence or comparing your timeline to others",
    uprightDetail: "After strain, The Star offers calm orientation. It doesn't promise instant completion—it promises a steady light to steer by.",
    reversedDetail: "Reversed, fatigue may be narrowing your view. Return to small restorative habits and stop measuring your pace against someone else's.",
    reflectionPrompt: "What long-range vision still feels worth working toward steadily?"
  },
  {
    name: "Ten of Wands",
    arcana: "Minor Arcana",
    suit: "Wands",
    upright: "carrying heavy obligations and nearing the end of a long push",
    reversed: "finally putting down responsibilities that aren't yours, feeling weighed down by pressure, learning to ask for support",
    uprightDetail: "The Ten of Wands reflects real effort, but warns that carrying everything solo eventually blocks your view of the path ahead.",
    reversedDetail: "Reversed, this is permission to drop, delegate, or renegotiate weight that doesn't belong on your shoulders alone.",
    reflectionPrompt: "Which obligation on your plate could be dropped, simplified, or shared?"
  },
  {
    name: "Queen of Cups",
    arcana: "Minor Arcana",
    suit: "Cups",
    upright: "emotional attunement, boundaries with warmth, and deep listening",
    reversed: "absorbing others' moods or neglecting your own vessel",
    uprightDetail: "The Queen of Cups holds space with calm depth—compassionate without losing her own center.",
    reversedDetail: "Reversed, empathy may be tipping into emotional exhaustion. Check where you are carrying feelings that aren't yours to fix.",
    reflectionPrompt: "How can you stay kind to others without abandoning your own boundaries?"
  },
  {
    name: "Ace of Swords",
    arcana: "Minor Arcana",
    suit: "Swords",
    upright: "decisive truth, cutting through noise, and a clear naming of facts",
    reversed: "mental fog, harsh self-talk, or arguing the wrong point",
    uprightDetail: "The Ace of Swords marks a moment where fog lifts and you can state the situation plainly, even if the truth feels sharp.",
    reversedDetail: "Reversed, over-analysis or blunt frustration may be clouding the real point. Slow down and verify what you actually know.",
    reflectionPrompt: "If you stripped away excuses and guesswork, what is the plain fact here?"
  },
  {
    name: "Five of Swords",
    arcana: "Minor Arcana",
    suit: "Swords",
    upright: "conflict, scarcity or testing in matters of intellect, conflict and discernment",
    reversed: "repairing fallout, stepping back from a feud, or releasing pride",
    uprightDetail: "The Five of Swords asks whether winning a particular argument is worth the cost to your peace or relationships.",
    reversedDetail: "Reversed, there is an opening to de-escalate, apologize where warranted, or walk away from a drain on your energy.",
    reflectionPrompt: "Is this tension worth engaging, or would stepping back protect what matters more?"
  },
  {
    name: "Four of Pentacles",
    arcana: "Minor Arcana",
    suit: "Pentacles",
    upright: "protecting reserves, stability, and guarding what matters",
    reversed: "loosening a grip, sharing, or rethinking security",
    uprightDetail: "The Four of Pentacles values healthy conservation—knowing what you have and protecting your foundation.",
    reversedDetail: "Reversed, holding too tightly to money, time, or control may be blocking the very flow or help you need.",
    reflectionPrompt: "Where is caution keeping you safe, and where is it keeping you stuck?"
  },
  {
    name: "Eight of Pentacles",
    arcana: "Minor Arcana",
    suit: "Pentacles",
    upright: "deliberate practice, skill-building, and quiet consistency",
    reversed: "burnout from repetition or chasing polish over purpose",
    uprightDetail: "The Eight of Pentacles honors steady craft. Showing up repeatedly builds competence faster than bursts of perfectionism.",
    reversedDetail: "Reversed, busywork or perfectionism may be draining momentum. Step back to make sure the effort serves the actual goal.",
    reflectionPrompt: "What single skill or habit will pay off most if you practice it consistently?"
  },
];

const POSITIONS = [
  { num: "01", label: "The past", caption: "What brought you here" },
  { num: "02", label: "The present", caption: "What asks for attention" },
  { num: "03", label: "The future", caption: "A direction to consider" },
];

const SUIT_ELEMENT = {
  Wands: "fire (creative energy, courage, and momentum)",
  Cups: "water (emotion, relationship, and intuition)",
  Swords: "air (thought, language, and discernment)",
  Pentacles: "earth (craft, embodiment, and material reality)",
};

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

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

function buildCombinedInsight({ question, intention, cards }) {
  const [past, present, future] = cards;
  const label = (c) => `${c.name}${c.reversed ? " (reversed)" : ""}`;
  const meaning = (c) => (c.reversed ? c.reversed : c.upright);

  const p1 = `For your question, “${question.trim()},” these three cards form one connected arc: ${label(past)} sets the starting point (${meaning(past)}), ${label(present)} shows what asks for your attention now (${meaning(present)}), and ${label(future)} points toward a direction to consider (${meaning(future)}).`;

  const majorCount = cards.filter((c) => c.arcana === "Major Arcana").length;
  const reversedCount = cards.filter((c) => c.reversed).length;
  const suits = [...new Set(cards.map((c) => c.suit).filter(Boolean))];

  let synthesis = "Taken together, the spread invites you to carry forward what the past has taught you, make one deliberate choice in the present, and leave the future open to your own influence.";
  if (majorCount >= 2) {
    synthesis = "Taken together, multiple Major Arcana cards mark a broader life lesson or turning point rather than only a passing detail.";
  } else if (reversedCount >= 2) {
    synthesis = "Taken together, the reversed cards invite an inward pause—rebalancing what is already in motion before forcing a new step.";
  } else if (suits.length === 1) {
    synthesis = `Taken together, the focus on ${suits[0]} places this reading squarely in the realm of ${SUIT_ELEMENT[suits[0]]}.`;
  }

  const p2 = intention.trim()
    ? `${synthesis} Keep your intention—“${intention.trim()}”—in view as you choose your next step.`
    : `${synthesis} Select Dive Deeper below for each card’s full breakdown directly beneath its image.`;

  return [p1, p2];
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
    img.src = `${CARD_BASE}${encodeURIComponent(card.name)}.png`;
    img.alt = `${card.name}, ${orientationText.toLowerCase()}`;
    article.appendChild(img);

    const text = document.createElement("div");
    text.innerHTML = `
      <p class="orientation-label${card.reversed ? " is-reversed" : ""}">${orientationText}</p>
      <p class="position-label">${pos.num} · ${pos.label}</p>
      <p class="position-caption">${pos.caption}</p>
      <h3 class="reading-card-name">${escapeHtml(card.name)}${card.reversed ? " · Reversed" : ""}</h3>
    `;
    article.appendChild(text);

    grid.appendChild(article);
  });
}

function renderInsight(paragraphs) {
  const container = document.getElementById("interpretation-text");
  container.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  document.getElementById("reading-actions").hidden = false;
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
    const paragraphs = buildCombinedInsight({ question, intention, cards });
    const readingDate = new Date().toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    dateEl.textContent = readingDate;
    renderSpread(cards);
    renderInsight(paragraphs);
    reminderEl.textContent = "Drawn fresh for this reading.";

    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          birthday,
          question,
          intention,
          readingDate,
          paragraphs,
          cards: cards.map((c, idx) => ({ ...c, position: POSITIONS[idx] })),
        })
      );
    } catch {
      // Ignore storage errors
    }
  });
}

init();
