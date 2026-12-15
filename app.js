import { getCards, removeCard, saveCard } from "./storage.js";

const positions = [
  { title: "The past", caption: "What brought you here" },
  { title: "The present", caption: "What asks for attention" },
  { title: "The possibility", caption: "A path to consider" },
];

const readingForm = document.querySelector("#reading-form");
const cardForm = document.querySelector("#card-form");
const deckGrid = document.querySelector("#deck-grid");
const spreadGrid = document.querySelector("#spread-grid");
const interpretation = document.querySelector("#interpretation");
const interpretationCopy = document.querySelector("#interpretation-copy");
const drawButton = document.querySelector("#draw-button");
const deckReminder = document.querySelector("#deck-reminder");
const cardFeedback = document.querySelector("#card-feedback");
const cardCount = document.querySelector("#header-card-count");
const emptyDeck = document.querySelector("#empty-deck");
const readingDate = document.querySelector("#reading-date");

let cards = [];
let deckImageUrls = [];
let spreadImageUrls = [];

function showError(message) {
  const notice = document.createElement("p");
  notice.className = "form-feedback error";
  notice.setAttribute("role", "alert");
  notice.textContent = message;
  document.querySelector("main").prepend(notice);
}

function revokeImageUrls(urls) {
  urls.forEach((url) => URL.revokeObjectURL(url));
  urls.length = 0;
}

function imageUrl(image, urls) {
  if (!image) return "";
  const url = URL.createObjectURL(image);
  urls.push(url);
  return url;
}

function updateDeckStatus() {
  const count = cards.length;
  cardCount.textContent = `${count} ${count === 1 ? "card" : "cards"}`;
  drawButton.disabled = count < 3;
  deckReminder.textContent =
    count < 3
      ? `Add ${3 - count} more ${3 - count === 1 ? "card" : "cards"} to your deck to begin.`
      : `${count} cards ready. Your draw will be random.`;
  emptyDeck.hidden = count > 0;
}

function renderDeck() {
  revokeImageUrls(deckImageUrls);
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
    if (card.image) {
      const image = document.createElement("img");
      image.src = imageUrl(card.image, deckImageUrls);
      image.alt = card.name;
      imageContainer.append(image);
    } else {
      imageContainer.textContent = "✳";
      imageContainer.setAttribute("aria-hidden", "true");
    }

    const content = document.createElement("div");
    content.className = "deck-card-content";
    const title = document.createElement("h3");
    title.textContent = card.name;
    const summary = document.createElement("p");
    summary.textContent = card.summary;
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-card";
    deleteButton.type = "button";
    deleteButton.textContent = "Remove card";
    deleteButton.addEventListener("click", () => deleteCard(card.id));
    content.append(title, summary, deleteButton);
    article.append(imageContainer, content);
    deckGrid.append(article);
  });

  updateDeckStatus();
}

async function loadCards() {
  try {
    cards = await getCards();
    renderDeck();
  } catch (error) {
    showError(`Your deck could not be loaded: ${error.message}`);
    drawButton.disabled = true;
    deckReminder.textContent = "Your browser could not open the local card library.";
  }
}

async function deleteCard(id) {
  try {
    await removeCard(id);
    cards = cards.filter((card) => card.id !== id);
    renderDeck();
  } catch (error) {
    cardFeedback.textContent = `Could not remove the card: ${error.message}`;
    cardFeedback.classList.add("error");
  }
}

cardForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  cardFeedback.textContent = "";
  cardFeedback.classList.remove("error");

  const formData = new FormData(cardForm);
  const name = String(formData.get("name") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const file = formData.get("image");

  if (!name || !summary) {
    cardFeedback.textContent = "Add a name and a meaning for this card.";
    cardFeedback.classList.add("error");
    return;
  }

  if (!(file instanceof File) || file.size === 0) {
    cardFeedback.textContent = "Choose an image for this card.";
    cardFeedback.classList.add("error");
    return;
  }

  if (file instanceof File && file.size > 8 * 1024 * 1024) {
    cardFeedback.textContent = "Choose an image smaller than 8 MB.";
    cardFeedback.classList.add("error");
    return;
  }

  if (file instanceof File && file.size > 0 && !file.type.startsWith("image/")) {
    cardFeedback.textContent = "Choose an image file.";
    cardFeedback.classList.add("error");
    return;
  }

  const card = {
    id: crypto.randomUUID(),
    name,
    summary,
    image: file,
  };

  try {
    await saveCard(card);
    cards.push(card);
    cards.sort((left, right) => left.name.localeCompare(right.name));
    cardForm.reset();
    cardFeedback.textContent = `${name} was added to your deck.`;
    renderDeck();
  } catch (error) {
    cardFeedback.textContent = `Could not save this card: ${error.message}`;
    cardFeedback.classList.add("error");
  }
});

function getZodiacSign(dateString) {
  if (!dateString) return "";
  const [, monthText, dayText] = dateString.split("-");
  const month = Number(monthText);
  const day = Number(dayText);
  const signs = [
    ["Capricorn", 1, 19], ["Aquarius", 2, 18], ["Pisces", 3, 20],
    ["Aries", 4, 19], ["Taurus", 5, 20], ["Gemini", 6, 20],
    ["Cancer", 7, 22], ["Leo", 8, 22], ["Virgo", 9, 22],
    ["Libra", 10, 22], ["Scorpio", 11, 21], ["Sagittarius", 12, 21],
    ["Capricorn", 12, 31],
  ];
  return signs.find(([, endMonth, endDay]) => month === endMonth && day <= endDay)?.[0]
    ?? signs.find(([, endMonth]) => month === endMonth + 1)?.[0]
    ?? "Capricorn";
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
  revokeImageUrls(spreadImageUrls);
  spreadGrid.replaceChildren();

  selection.forEach((card, index) => {
    const slot = document.createElement("article");
    slot.className = "spread-slot";
    const image = document.createElement(card.image ? "img" : "div");
    image.className = card.image ? "reading-card-image" : "reading-card-image is-empty";
    if (card.image) {
      image.src = imageUrl(card.image, spreadImageUrls);
      image.alt = card.name;
    } else {
      image.textContent = "✳";
      image.setAttribute("aria-hidden", "true");
    }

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
  interpretationCopy.textContent = buildInterpretation(selection, question, intention, birthday);
  interpretation.hidden = false;
  readingDate.textContent = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
});

loadCards();
