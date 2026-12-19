const positions = [
  { title: "The past", caption: "What brought you here" },
  { title: "The present", caption: "What asks for attention" },
  { title: "The possibility", caption: "A path to consider" },
];

const readingForm = document.querySelector("#reading-form");
const deckGrid = document.querySelector("#deck-grid");
const spreadGrid = document.querySelector("#spread-grid");
const interpretation = document.querySelector("#interpretation");
const interpretationCopy = document.querySelector("#interpretation-copy");
const drawButton = document.querySelector("#draw-button");
const deckReminder = document.querySelector("#deck-reminder");
const cardCount = document.querySelector("#header-card-count");
const emptyDeck = document.querySelector("#empty-deck");
const readingDate = document.querySelector("#reading-date");
const sharedDeckLink = document.querySelector("#shared-deck-link");
const deckSection = document.querySelector("#deck");
const introCard = document.querySelector("#intro-card");
const introCardImage = introCard.querySelector("img");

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
      || typeof card.image !== "string"
    ) {
      throw new Error(`Card ${index + 1} needs an id, name, summary, and image path.`);
    }

    if (ids.has(card.id)) {
      throw new Error(`The card id "${card.id}" is used more than once.`);
    }
    ids.add(card.id);

    return {
      id: card.id,
      name: card.name.trim(),
      summary: card.summary.trim(),
      image: imageUrl(card.image),
    };
  }).sort((left, right) => left.name.localeCompare(right.name));
}

function updateDeckStatus() {
  const count = cards.length;
  cardCount.textContent = `${count} ${count === 1 ? "card" : "cards"}`;
  drawButton.disabled = count < 3;
  deckReminder.textContent =
    count === 0
      ? "Add at least 3 cards to begin."
      : count < 3
        ? `You need ${3 - count} more ${3 - count === 1 ? "card" : "cards"} to begin.`
        : "Ready when you are.";
  emptyDeck.hidden = count > 0;
}

function renderDeck() {
  deckGrid.replaceChildren();

  if (cards.length === 0) {
    deckGrid.append(emptyDeck);
    updateDeckStatus();
    return;
  }

  cards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "deck-card";

    const imageContainer = document.createElement("div");
    imageContainer.className = "deck-card-image";
    const image = document.createElement("img");
    image.src = card.image;
    image.alt = card.name;
    imageContainer.append(image);

    const content = document.createElement("div");
    content.className = "deck-card-content";
    const title = document.createElement("h3");
    title.textContent = card.name;
    const summary = document.createElement("p");
    summary.textContent = card.summary;
    content.append(title, summary);
    article.append(imageContainer, content);
    deckGrid.append(article);
  });

  updateDeckStatus();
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
    showError(`The shared deck could not be loaded: ${error.message}`);
    drawButton.disabled = true;
    deckReminder.textContent = "The shared deck is unavailable.";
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
    const summary = document.createElement("p");
    summary.className = "reading-card-summary";
    summary.textContent = card.summary;
    slot.append(image, label, caption, name, summary);
    spreadGrid.append(slot);
  });
}

function buildInterpretation(selection, question, intention, birthday) {
  const [past, present, possibility] = selection;
  const parts = [
    `As you sit with “${question},” ${past.name} points back to what may have shaped this moment: ${past.summary}`,
    `${present.name} brings your attention to the present, inviting you to consider ${present.summary}`,
    `Looking ahead, ${possibility.name} offers a possibility to explore: ${possibility.summary}`,
  ];

  if (intention) {
    parts.push(`Keep your intention—“${intention}”—close as you reflect on how these ideas connect.`);
  }

  const sign = getZodiacSign(birthday);
  if (sign) {
    parts.push(`Your ${sign} birthday can be another personal lens for considering what resonates.`);
  }

  return parts.join(" ");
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
  renderDeck();
  introCardImage.src = introCardImage.dataset.src;
  sharedDeckLink.hidden = false;
  deckSection.hidden = false;
  introCard.hidden = false;
  interpretationCopy.textContent = buildInterpretation(selection, question, intention, birthday);
  interpretation.hidden = false;
  readingDate.textContent = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
});

loadCards();
