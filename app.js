const DECK = [
  {
    name: "The Fool",
    arcana: "Major Arcana",
    suit: null,
    keywords: ["new beginnings", "leap of faith", "openness"],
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
    keywords: ["agency", "craft", "focus"],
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
    keywords: ["intuition", "stillness", "subtext"],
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
    keywords: ["balance", "alchemy", "moderation"],
    upright: "finding the middle ground, steady healing, and calm adaptability",
    reversed: "impatience, extremes, or forcing a pace that isn't ready",
    uprightDetail: "Temperance is the card of patient blending—combining opposing needs, pacing your energy, and letting steady adjustments compound over time.",
    reversedDetail: "Reversed, things may be swinging between all-or-nothing extremes. Look for the sustainable middle pace you can actually keep next week.",
    reflectionPrompt: "What two competing priorities need blending rather than choosing one over the other?"
  },
  {
    name: "The Tower",
    arcana: "Major Arcana",
    suit: null,
    keywords: ["upheaval", "truth", "reset"],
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
    keywords: ["hope", "recovery", "direction"],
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
    keywords: ["burden", "responsibility", "delegation"],
    upright: "carrying heavy obligations and nearing the end of a long push",
    reversed: "putting down responsibilities that aren't yours and asking for support",
    uprightDetail: "The Ten of Wands reflects real effort, but warns that carrying everything solo eventually blocks your view of the path ahead.",
    reversedDetail: "Reversed, this is permission to drop, delegate, or renegotiate weight that doesn't belong on your shoulders alone.",
    reflectionPrompt: "Which obligation on your plate could be dropped, simplified, or shared?"
  },
  {
    name: "Queen of Cups",
    arcana: "Minor Arcana",
    suit: "Cups",
    keywords: ["empathy", "boundaries", "emotional depth"],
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
    keywords: ["clarity", "truth", "breakthrough"],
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
    keywords: ["conflict", "discernment", "boundaries"],
    upright: "friction, ego tests, and choosing discernment over winning",
    reversed: "repairing fallout, stepping back from a feud, or releasing pride",
    uprightDetail: "The Five of Swords asks whether winning a particular argument is worth the cost to your peace or relationships.",
    reversedDetail: "Reversed, there is an opening to de-escalate, apologize where warranted, or walk away from a drain on your energy.",
    reflectionPrompt: "Is this tension worth engaging, or would stepping back protect what matters more?"
  },
  {
    name: "Four of Pentacles",
    arcana: "Minor Arcana",
    suit: "Pentacles",
    keywords: ["security", "reserves", "control"],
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
    keywords: ["practice", "mastery", "consistency"],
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

function buildCombinedSummary({ question, intention, birthday, cards }) {
  const [past, present, future] = cards;
  const cleanQuestion = question.trim();
  const birthPrefix = formatBirthdayTouch(birthday);

  const label = (c) => `${c.name}${c.reversed ? " (reversed)" : ""}`;
  const theme = (c) => (c.reversed ? c.reversed : c.upright);

  const arcLine = `${birthPrefix}for “${cleanQuestion},” these three cards tell one continuous story: ${label(past)} sets the backdrop (${theme(past)}), ${label(present)} defines the immediate work (${theme(present)}), and ${label(future)} shows where that momentum can lead (${theme(future)}).`;

  const majorCount = cards.filter((c) => c.arcana === "Major Arcana").length;
  const reversedCount = cards.filter((c) => c.reversed).length;
  const suits = [...new Set(cards.map((c) => c.suit).filter(Boolean))];

  let synthesis = "";
  if (majorCount >= 2) {
    synthesis = `Together, the presence of multiple Major Arcana cards signals a meaningful turning point rather than a routine bump in the road.`;
  } else if (reversedCount >= 2) {
    synthesis = `Taken together, the heavy reversed energy suggests internal recalibration before outward expansion—pause, simplify, and adjust what is already in motion.`;
  } else if (suits.length === 1) {
    synthesis = `With the minor cards concentrated in ${suits[0]}, the spread points straight toward ${SUIT_ELEMENT[suits[0]]}.`;
  } else {
    synthesis = `Taken together, the arc moves from recognizing what shaped the moment, to choosing deliberately right now, to leaving the future open to your own action.`;
  }

  const intentionLine = intention.trim()
    ? ` Let your intention—“${intention.trim()}”—tie all three cards together as you decide your next step.`
    : ` Use the link below to dive deeper into each card’s full symbolism and reflection prompt.`;

  return [arcLine, synthesis + intentionLine];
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
    img.src = `./The-Alchemist-s-Eye/cards/${encodeURIComponent(card.name)}.png`;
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
    const paragraphs = buildCombinedSummary({ question, intention, birthday, cards });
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
        JSON.stringify({
          birthday,
          question,
          intention,
          cards: cards.map((card, idx) => ({ ...card, position: POSITIONS[idx] })),
          paragraphs,
          readingDate,
        })
      );
    } catch {
      // Ignore storage restrictions
    }
  });
}

init();
