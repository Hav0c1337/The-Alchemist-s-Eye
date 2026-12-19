const positions = [
  { title: "The past", caption: "What brought you here" },
  { title: "The present", caption: "What asks for attention" },
  { title: "The future", caption: "A direction to consider" },
];

const readingForm = document.querySelector("#reading-form");
const spreadGrid = document.querySelector("#spread-grid");
const interpretation = document.querySelector("#interpretation");
const interpretationPast = document.querySelector("#interpretation-past");
const interpretationPresent = document.querySelector("#interpretation-present");
const interpretationFuture = document.querySelector("#interpretation-future");
const drawButton = document.querySelector("#draw-button");
const deckReminder = document.querySelector("#deck-reminder");
const readingDate = document.querySelector("#reading-date");

let cards = [];

function showError(message) {
  const notice = document.createElement("p");
  notice.className = "form-feedback error";
  notice.setAttribute("role", "alert");
  notice.textContent = message;
  document.querySelector("main").prepend(notice);
}

function imageUrl(path) {
  if (!/^cards\/[A-Za-z0-9._ -]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(path)) {
    throw new Error(`Invalid image path "${path}". Use an image file under cards/.`);
  }
  return new URL(path, import.meta.url).href;
}

function parseCatalog(catalog) {
  if (!catalog || !Array.isArray(catalog.cards)) {
    throw new Error("deck.json must contain a cards array.");
  }

  const ids = new Set();
  return catalog.cards.map((card, index) => {
    if (
      !card
      || typeof card.id !== "string"
      || !/^[a-z0-9][a-z0-9-]*$/i.test(card.id)
      || typeof card.name !== "string"
      || !card.name.trim()
      || typeof card.summary !== "string"
      || !card.summary.trim()
      || typeof card.guidance !== "string"
      || !card.guidance.trim()
      || typeof card.image !== "string"
    ) {
      throw new Error(`Card ${index + 1} needs an id, name, summary, guidance, and image path.`);
    }

    if (ids.has(card.id)) {
      throw new Error(`The card id "${card.id}" is used more than once.`);
    }
    ids.add(card.id);

    return {
      id: card.id,
      name: card.name.trim(),
      summary: card.summary.trim(),
      guidance: card.guidance.trim(),
      image: imageUrl(card.image),
    };
  }).sort((left, right) => left.name.localeCompare(right.name));
}

function updateDeckStatus() {
  const count = cards.length;
  drawButton.disabled = count < 3;
  deckReminder.textContent =
    count === 0
      ? "No cards are available for a reading yet."
      : count < 3
        ? "At least 3 cards are needed to draw."
        : "Ready when you are.";
}

async function loadCards() {
  try {
    const response = await fetch(new URL("./deck.json", import.meta.url));
    if (!response.ok) {
      throw new Error(`Could not load deck.json (HTTP ${response.status}).`);
    }

    const catalog = await response.json();
    cards = parseCatalog(catalog);
    updateDeckStatus();
  } catch (error) {
    showError(`The cards could not be loaded: ${error.message}`);
    drawButton.disabled = true;
    deckReminder.textContent = "The cards are unavailable right now.";
  }
}

function getZodiacSign(dateString) {
  if (!dateString) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return "";

  const date = new Date(`${dateString}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateString) return "";

  const [, monthText, dayText] = dateString.split("-");
  const monthDay = Number(monthText) * 100 + Number(dayText);
  const boundaries = [
    [120, "Aquarius"],
    [219, "Pisces"],
    [321, "Aries"],
    [420, "Taurus"],
    [521, "Gemini"],
    [621, "Cancer"],
    [723, "Leo"],
    [823, "Virgo"],
    [923, "Libra"],
    [1023, "Scorpio"],
    [1122, "Sagittarius"],
    [1222, "Capricorn"],
  ];

  let sign = "Capricorn";
  for (const [start, name] of boundaries) {
    if (monthDay < start) break;
    sign = name;
  }
  return sign;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function renderSpread(selection) {
  spreadGrid.replaceChildren();

  selection.forEach((card, index) => {
    const slot = document.createElement("article");
    slot.className = "spread-slot";
    const image = document.createElement("img");
    image.className = "reading-card-image";
    image.src = card.image;
    image.alt = card.name;

    const label = document.createElement("p");
    label.className = "position-label";
    label.textContent = `${String(index + 1).padStart(2, "0")} · ${positions[index].title}`;
    const caption = document.createElement("p");
    caption.className = "position-caption";
    caption.textContent = positions[index].caption;
    const name = document.createElement("h3");
    name.className = "reading-card-name";
    name.textContent = card.name;
    slot.append(image, label, caption, name);
    spreadGrid.append(slot);
  });
}

function buildInterpretation(selection, intention, birthday) {
  const [past, present, future] = selection;
  const sign = getZodiacSign(birthday);
  return {
    past: `Something from earlier in your journey may still be influencing how you see this question. ${past.guidance} Consider what you have learned and what you are ready to carry forward.`,
    present: `The present position asks you to focus on what is within your control now. ${present.guidance}${sign ? ` Your ${sign} perspective may help you notice which response feels most natural.` : ""}`,
    future: `The future position offers a direction to explore, not a fixed prediction. ${future.guidance}${intention ? ` Your intention to ${intention} can shape a small next step.` : " Choose one practical step that moves you toward the outcome you want."}`,
  };
}

readingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (cards.length < 3) return;

  const formData = new FormData(readingForm);
  const question = String(formData.get("question") ?? "").trim();
  const intention = String(formData.get("intention") ?? "").trim();
  const birthday = String(formData.get("birthday") ?? "");
  if (!question) return;

  const selection = shuffle(cards).slice(0, 3);
  renderSpread(selection);
  const reading = buildInterpretation(selection, intention, birthday);
  interpretationPast.textContent = reading.past;
  interpretationPresent.textContent = reading.present;
  interpretationFuture.textContent = reading.future;
  interpretation.hidden = false;
  readingDate.textContent = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
});

loadCards();
