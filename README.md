# Arcana

Arcana is a static three-card tarot reflection app. It draws unique cards from
one catalog and creates a past, present, and future reading from their guidance,
the visitor's question, and any supplied intention or birthday sign.

## Add cards to the shared deck

The shared catalog is `deck.json`; card images live in `cards/`. Add image
files to `cards/`, then add a matching record to the `cards` array in
`deck.json`:

```json
{
  "cards": [
    {
      "id": "the-star",
      "name": "The Star",
      "image": "cards/the-star.webp",
      "summary": "Renewed hope, openness, and a chance to find your direction.",
      "guidance": "Let a new sense of hope shape one practical step toward the future you want."
    }
  ]
}
```

Use a unique lowercase id containing letters, numbers, and hyphens. Each card
needs a short summary and original guidance used to interpret it for the past,
present, and future positions. Images must be in `cards/` and use `.avif`,
`.gif`, `.jpg`, `.jpeg`, `.png`, or `.webp`. Add at least three cards for
readings to become available. Commit the image files and `deck.json` together
so every visitor receives the same updated deck. The public website serves
these images and meanings, so only include content you have permission to
publish.

There is no shared upload form: the catalog is read-only in the app and is
updated through repository changes. A shared upload dashboard would need a
backend and authenticated storage.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow that enables GitHub Pages
and publishes the static site when changes are pushed to `main`.

1. Push the `deck.json` and image changes to `main` (or run the workflow
   manually from **Actions**).
2. Open the successful **Deploy static app to GitHub Pages** run to find the
   site URL.
3. If the workflow cannot enable Pages, open **Settings → Pages** and set the
   source to **GitHub Actions**, then rerun the workflow.

The repository is private. GitHub Pages availability and visibility for a
private repository depend on the account plan and Pages settings. The
repository itself does not need to be made public, but the deployed site and
its card assets may be visible to anyone with the site URL.

## Run locally

No build step or external service is required:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Privacy and interpretation

Card images and summaries are part of the shared static site. Reading inputs
stay in the visitor's browser and are not saved or sent to a server. The
interpretation is composed locally; it does not call an AI service or make
predictions.
