THE ALCHEMIST'S EYE - GITHUB PAGES

1. Copy the CONTENTS of tarot-site/ to the ROOT of your GitHub Pages repository (not the tarot-site folder itself).
2. Place your existing CSV at data/cards.csv. Keep all 78 rows.
3. Put your existing card images in images/cards/ (or edit the image paths in app.js and details.js to match your repository).
4. CSV columns supported (case/spacing insensitive): Name or Card Name; Image or Filename; Upright Meaning; Reversed Meaning; Keywords; Reversed Keywords; Description; Symbolism.
5. The Image column should be a filename such as The Fool.png. If omitted, the site tries <card name>.png. Filenames and case must match GitHub exactly.
6. Enable GitHub Pages in repository Settings > Pages, deploy from your main branch root.
7. The website fetches data/cards.csv automatically. Visitors do NOT upload anything. Temporary test upload controls can be removed after your deck is verified.
8. The Donate button opens https://buymeacoffee.com/thebluealchemist.
9. The Dive Deeper page preserves the current three-card draw in sessionStorage for the current browser tab.
10. Cinzel is loaded from Google Fonts; an internet connection is required.

IMPORTANT: Your actual CSV and 78 card images are NOT included in this package because they have not been provided in this conversation. If your repository uses different paths or CSV column names, adjust them before publishing.
