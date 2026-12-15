const DATABASE_NAME = "arcana-tarot";
const DATABASE_VERSION = 1;
const STORE_NAME = "cards";

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open the card library."));
  });
}

async function withStore(mode, operation) {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, mode);
    const store = transaction.objectStore(STORE_NAME);
    const request = operation(store);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not access the card library."));
    transaction.onabort = () => reject(transaction.error ?? new Error("The card library update was interrupted."));
    transaction.oncomplete = () => database.close();
  });
}

export function getCards() {
  return withStore("readonly", (store) => store.getAll());
}

export function saveCard(card) {
  return withStore("readwrite", (store) => store.put(card));
}

export function removeCard(id) {
  return withStore("readwrite", (store) => store.delete(id));
}
