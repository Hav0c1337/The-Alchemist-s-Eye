# Arcana

Arcana is a small, browser-based tarot reflection app. Add your own card images
and meanings, then draw a random three-card spread (past, present, possibility)
and get a short interpretation grounded in the saved summaries and your
question or intention.

## Run locally

No build step or external service is required. Serve this directory over HTTP
(ES modules and IndexedDB are not available from `file://` URLs):

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Use

1. Add at least three cards. A card name, image (maximum 8 MB), and meaning are
   required.
2. Enter a question, and optionally a birthday and intention.
3. Draw a spread. The cards are selected at random without repeats.

The interpretation is generated in the browser from the three saved summaries,
the question, and any supplied intention or birthday sign. It does not call an
AI service or make predictions.

## Privacy and storage

Card details and images are saved in this browser's IndexedDB database. Reading
inputs are used in the current page only and aren't saved or transmitted.
Clearing browser site data removes the local deck. The app has no account,
server, or analytics.
